import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { IErrorResponse } from '@shared/interfaces/api-responses.interface';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.error) {
        return throwError(() => error.error as IErrorResponse);
      }

      return throwError(
        () =>
          ({
            statusCode: error.status,
            message: 'Something went wrong. Please try again later.',
            success: false,
          }) as IErrorResponse
      );
    })
  );
};
