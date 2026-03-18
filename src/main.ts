import { Logger, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as Sentry from '@sentry/nestjs';
import cookieParser from 'cookie-parser';
import { cleanupOpenApiDoc } from 'nestjs-zod';

import { AppModule } from './app.module';
import { ConfigService } from './config/config.service';

const bootstrap = async () => {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  try {
    // oxlint-disable-next-line typescript/no-unsafe-call, typescript/no-unsafe-member-access, no-magic-numbers
    app.getHttpAdapter().getInstance().set('trust proxy', 1);
  } catch {
    // Ignored
  }

  app.enableVersioning({
    type: VersioningType.URI,
  });

  app.enableCors({
    // oxlint-disable-next-line promise/prefer-await-to-callbacks
    origin: (origin, callback) => {
      if (configService.isDev()) {
        // oxlint-disable-next-line typescript/no-unsafe-call, promise/prefer-await-to-callbacks
        callback(null, true);
        return;
      }
      const origins = configService.get('CORS_ORIGINS');
      if (
        !origin ||
        origins === '*' ||
        origins.includes((origin as string).toLowerCase())
      ) {
        // oxlint-disable-next-line typescript/no-unsafe-call, promise/prefer-await-to-callbacks
        callback(null, true);
      } else {
        // oxlint-disable-next-line typescript/no-unsafe-call, promise/prefer-await-to-callbacks
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  app.use(cookieParser(configService.get('JWT_SECRET')));

  if (configService.isDev()) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('Imb')
      .setVersion('1.0')
      .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      })
      .build();
    const documentFactory = () =>
      cleanupOpenApiDoc(SwaggerModule.createDocument(app, swaggerConfig));
    SwaggerModule.setup('api', app, documentFactory);
  } else {
    const dsn = configService.get('SENTRY_DSN');
    if (dsn)
      Sentry.init({
        dsn,
        sendDefaultPii: true,
      });
  }

  await (configService.get('HOSTNAME')
    ? app.listen(configService.get('PORT'), configService.get('HOSTNAME')!)
    : app.listen(configService.get('PORT')));
  Logger.log(
    `🚀 Application is running ${await app.getUrl()}`,
    'NestApplication',
  );
};
// eslint-disable-next-line typescript/no-floating-promises
bootstrap();
