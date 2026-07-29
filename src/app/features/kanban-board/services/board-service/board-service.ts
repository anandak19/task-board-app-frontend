import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IBoardColumnResponse, IBoardResponse } from '@features/kanban-board/interfaces/api-response.interface';
import { delay } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BoardService {
  private readonly END_POINT = 'boards';

  private _http = inject(HttpClient);

  // TODO: METHOD TO CREATE NEW BOARD
  createBoard() {
    return this._http.post<IBoardResponse>(`${this.END_POINT}`, {});
  }

  // TODO: METHOD TO GET USERS BOARD
  getBoards() {
    return this._http.get<IBoardResponse>(`${this.END_POINT}`);
  }

  // TODO: METHOD TO GET BOARD COLUMNS BY BOARD ID
  getBoardColumns(boardId: string) {
    return this._http.get<IBoardColumnResponse[]>(`${this.END_POINT}/${boardId}/columns`);
  }
}
