import type { LoginType, Me } from '@buffetti-workspace/types';
import type { Request, Response } from 'express';

import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Query,
  Req,
  Res,
} from '@nestjs/common';
// oxlint-disable-next-line typescript/consistent-type-imports
import { JwtService } from '@nestjs/jwt';
import {
  ApiBearerAuth,
  ApiExtraModels,
  ApiResponse,
  getSchemaPath,
} from '@nestjs/swagger';
import cookieSignature from 'cookie-signature';

// oxlint-disable-next-line typescript/consistent-type-imports
import { ConfigService } from '@/config/config.service';

import type { AuthRequest } from './auth-request';

// oxlint-disable-next-line typescript/consistent-type-imports
import { AuthService } from './auth.service';
// oxlint-disable-next-line typescript/consistent-type-imports
import { LoginQueryDto } from './dto/login-query.dto';
// oxlint-disable-next-line typescript/consistent-type-imports
import { LoginRequestDto } from './dto/login-request.dto';
import { Auth } from './entities/auth.entity';
import { Me as MeModel } from './entities/me.entity';
import {
  ACCESS_TOKEN_COOKIE_NAME,
  ACCESS_TOKEN_TIMEOUT,
  base64Encode,
  extractPayload,
  extractRefreshToken,
  type JwtPayload,
  REFRESH_TOKEN_COOKIE_NAME,
  REFRESH_TOKEN_TIMEOUT,
  SECOND,
  unauthenticated,
} from './internal';
import { Public } from './public.decorator';

const COOKIE_OPTIONS = {
  httpOnly: true,
  signed: true,
  sameSite: 'strict',
} as const;

const makeMe = <T extends Me>(me: T): Me => ({
  id: me.id,
  firstName: me.firstName,
  lastName: me.lastName,
  nickname: me.nickname,
  phoneNumber: me.phoneNumber,
  permissions: me.permissions,
});

const OK = 200;
const NO_CONTENT = 204;

const makeLoginRes = <T extends Me>(me_: T, refreshToken: string) => {
  const me = makeMe(me_);

  const accessToken = {
    ...me,
    sub: String(me.id),
    sid: refreshToken,
  } satisfies JwtPayload;
  return {
    accessToken,
    me,
  };
};

const sendTokens = async <T extends Me>(
  jwtService: JwtService,
  configService: ConfigService,
  me_: T,
  refreshToken: string,
  res: Response,
): Promise<Response> => {
  const { accessToken, me } = makeLoginRes(me_, refreshToken);

  return res.status(OK).json({
    accessToken: await jwtService.signAsync(accessToken, { expiresIn: '15m' }),
    refreshToken: cookieSignature.sign(
      refreshToken,
      configService.get('JWT_SECRET'),
    ),
    user: me,
  });
};

const sendCookies = <T extends Me>(
  configService: ConfigService,
  me_: T,
  refreshToken: string,
  res: Response,
): Promise<Response> => {
  const { accessToken, me } = makeLoginRes(me_, refreshToken);
  const cookieOptions = {
    secure: !configService.isDev(),
    ...COOKIE_OPTIONS,
  };
  const iat = Math.floor(Date.now() / SECOND);
  const exp = iat + Math.floor(ACCESS_TOKEN_TIMEOUT / SECOND);

  return Promise.resolve(
    res
      .status(OK)
      .cookie(
        ACCESS_TOKEN_COOKIE_NAME,
        base64Encode(JSON.stringify({ ...accessToken, iat, exp })),
        {
          ...cookieOptions,
          maxAge: ACCESS_TOKEN_TIMEOUT,
        },
      )
      .cookie(REFRESH_TOKEN_COOKIE_NAME, refreshToken, {
        ...cookieOptions,
        path: '/v1/auth/refresh',
        maxAge: REFRESH_TOKEN_TIMEOUT,
      })
      .json(me),
  );
};

const sendLogin = <T extends Me>(
  kind: LoginType,
  jwtService: JwtService,
  configService: ConfigService,
  me: T,
  refreshToken: string,
  res: Response,
): Promise<Response> =>
  kind === 'cookie'
    ? sendCookies(configService, me, refreshToken, res)
    : sendTokens(jwtService, configService, me, refreshToken, res);

@Controller({ path: 'auth', version: '1' })
export class AuthController {
  constructor(
    private readonly jwtService: JwtService,
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {}

  @Post('login')
  @Public()
  @ApiExtraModels(Auth)
  @ApiResponse({
    status: 200,
    description: 'Logged in',
    schema: {
      oneOf: [
        {
          $ref: getSchemaPath(Auth),
        },
        {
          $ref: getSchemaPath(MeModel),
        },
      ],
    },
  })
  async postLogin(
    @Body() credentials: LoginRequestDto,
    @Query() dto: LoginQueryDto,
    @Res() res: Response,
  ): Promise<Response> {
    const { me, refreshToken } = await this.authService.login(credentials);

    return sendLogin(
      dto.type ?? 'token',
      this.jwtService,
      this.configService,
      me,
      refreshToken,
      res,
    );
  }

  @Get('me')
  @ApiBearerAuth()
  @ApiResponse({ status: 200, type: MeModel })
  @ApiResponse({ status: 401, description: 'Expired token' })
  @HttpCode(OK)
  getMe(@Req() req: AuthRequest): Me {
    return makeMe(req.user);
  }

  @Get('refresh')
  @Public()
  @ApiBearerAuth()
  @ApiResponse({
    status: 200,
    description: 'Refreshed',
    schema: {
      oneOf: [
        {
          $ref: getSchemaPath(Auth),
        },
        {
          $ref: getSchemaPath(MeModel),
        },
      ],
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized or expired' })
  async getRefresh(
    @Req() req: Request,
    @Res() res: Response,
  ): Promise<Response> {
    const extracted = extractRefreshToken(
      req,
      this.configService.get('JWT_SECRET'),
    );
    if (!extracted) throw unauthenticated();
    const { me, refreshToken } = await this.authService.reload(extracted.token);

    return sendLogin(
      extracted.type ?? 'token',
      this.jwtService,
      this.configService,
      me,
      refreshToken,
      res,
    );
  }

  @Post('logout')
  @Public()
  @ApiResponse({ status: NO_CONTENT, description: 'Logged out' })
  async postLogout(
    @Req() req: Request,
    @Res() res: Response,
  ): Promise<Response> {
    {
      let payload: JwtPayload | null = null;
      try {
        payload = await extractPayload(this.jwtService, req, false);
      } catch {
        // Ignored
      }
      if (payload) {
        await this.authService.revokeRefreshToken(payload.sid);
      }
    }

    const cookieOptions = {
      secure: !this.configService.isDev(),
      ...COOKIE_OPTIONS,
    };

    return res
      .status(NO_CONTENT)
      .clearCookie(ACCESS_TOKEN_COOKIE_NAME, cookieOptions)
      .clearCookie(REFRESH_TOKEN_COOKIE_NAME, {
        ...cookieOptions,
        path: '/v1/auth/refresh',
      })
      .send();
  }

  @Get('cleanup')
  @Public()
  @HttpCode(NO_CONTENT)
  @ApiResponse({ status: NO_CONTENT, description: 'Expired tokens removed' })
  getCleanup(): Promise<void> {
    return this.authService.cleanup();
  }
}
