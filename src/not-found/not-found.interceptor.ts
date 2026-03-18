import {
  type CallHandler,
  type ExecutionContext,
  Injectable,
  type NestInterceptor,
  NotFoundException,
} from '@nestjs/common';
import { NoResultError } from 'kysely';
import { catchError, type Observable } from 'rxjs';

@Injectable()
export class NotFoundInterceptor implements NestInterceptor {
  intercept(
    _context: ExecutionContext,
    next: CallHandler,
  ): Observable<unknown> {
    return next.handle().pipe(
      // oxlint-disable-next-line promise/prefer-await-to-callbacks
      catchError((error) => {
        throw error instanceof NoResultError
          ? new NotFoundException(error.message)
          : error;
      }),
    );
  }
}
