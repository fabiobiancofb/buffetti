// oxlint-disable-next-line typescript/consistent-type-imports
import {
  ArgumentsHost,
  Catch,
  HttpException,
  HttpServer,
  Logger,
} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import * as Sentry from '@sentry/nestjs';

// eslint-disable-next-line @typescript-eslint/consistent-type-imports
import { JwtPayload } from '@/auth/internal';

const isExpectedError = (exception: unknown): boolean => {
  if (typeof exception === 'object' && exception !== null) {
    return 'status' in exception || 'error' in exception;
  }
  return false;
};

class SentryGlobalFilter extends BaseExceptionFilter {
  public readonly __SENTRY_INTERNAL__: boolean;
  private readonly _logger: Logger;

  public constructor(applicationRef?: HttpServer) {
    super(applicationRef);
    this.__SENTRY_INTERNAL__ = true;
    this._logger = new Logger('ExceptionsHandler');
  }

  public catch(exception: unknown, host: ArgumentsHost): void {
    const contextType = host.getType<string>();

    if (contextType === 'graphql') {
      if (exception instanceof HttpException) {
        throw exception;
      }

      if (exception instanceof Error) {
        this._logger.error(exception.message, exception.stack);
      }

      Sentry.captureException(exception, {
        mechanism: {
          handled: false,
          type: 'auto.graphql.nestjs.global_filter',
        },
      });
      throw exception;
    }

    if (contextType === 'rpc') {
      if (exception instanceof HttpException) {
        throw exception;
      }

      if (!(exception instanceof Error)) {
        if (!isExpectedError(exception)) {
          Sentry.captureException(exception, {
            mechanism: {
              handled: false,
              type: 'auto.rpc.nestjs.global_filter',
            },
          });
        }
        throw exception;
      }

      if (!isExpectedError(exception)) {
        Sentry.captureException(exception, {
          mechanism: {
            handled: false,
            type: 'auto.rpc.nestjs.global_filter',
          },
        });
      }

      this._logger.warn(
        'IMPORTANT: RpcException should be handled with a dedicated Rpc exception filter, not the generic SentryGlobalFilter',
      );

      this._logger.error(exception.message, exception.stack);
      return;
    }

    if (!isExpectedError(exception)) {
      const ctx = host.switchToHttp();
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const { user: u, url } = ctx.getRequest();

      Sentry.withScope((scope) => {
        if (u) {
          const user = u as JwtPayload;
          scope.setUser({
            id: user.id,
            username: user.nickname,
          });
        }

        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        scope.setTag('path', url);

        Sentry.captureException(exception, {
          mechanism: {
            handled: false,
            type: 'auto.http.nestjs.global_filter',
          },
        });
      });
    }

    // eslint-disable-next-line consistent-return, promise/valid-params, typescript/no-confusing-void-expression
    return super.catch(exception, host);
  }
}
Catch()(SentryGlobalFilter);
export { SentryGlobalFilter };
