import { inject, Injectable } from '@angular/core';
import { IBoard } from '../interfaces/board.interface';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { catchError, Observable, of, throwError } from 'rxjs';
import { BoardService } from '../services/board-service/board-service';
import { IBoardResponse } from '../interfaces/api-response.interface';
import { HttpErrorResponse } from '@angular/common/http';
import { IErrorResponse } from '@shared/interfaces/api-responses.interface';

@Injectable({
  providedIn: 'root',
})
export class BoardResolver implements Resolve<IBoardResponse | IErrorResponse> {
  private _boardService = inject(BoardService);

  resolve(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): Observable<IBoardResponse | IErrorResponse> {
    return this._boardService.getBoards().pipe(
      catchError((err: HttpErrorResponse) => {
        return of(err.error as IErrorResponse);
      }),
    );
  }
}
