import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatGridListModule } from '@angular/material/grid-list';
import { IBoard } from '@features/kanban-board/interfaces/board.interface';
import { BoardService } from '@features/kanban-board/services/board-service/board-service';
import { ButtonComponent } from "@shared/components/ui/button-component/button-component";
import { TaskCardComponent } from "@features/kanban-board/components/task-card-component/task-card-component";
import { ActivatedRoute } from '@angular/router';
import { SnackbarService } from '@core/services/snackbar/snackbar-service';
import { HttpErrorResponse } from '@angular/common/http';
import { IErrorResponse } from '@shared/interfaces/api-responses.interface';
import { MatDialog } from '@angular/material/dialog';
import { TaskFormModal } from '@features/kanban-board/components/task-form-modal/task-form-modal';

@Component({
  selector: 'app-kanban-board-page',
  imports: [MatGridListModule, ButtonComponent, TaskCardComponent],
  templateUrl: './kanban-board-page.html',
  styleUrl: './kanban-board-page.scss',
})
export class KanbanBoardPage implements OnInit {
  userBoard = signal<IBoard | null>(null);
  // get users board
  /**
   * if no board find sow button to create new board
   * 
   * after getting the board . call method to gets its columns and cards
   */
  private _boardService = inject(BoardService);
  private _destroyRef = inject(DestroyRef);
  private _snackbarService = inject(SnackbarService);
  private dialog = inject(MatDialog);

  private readonly activatedRoute = inject(ActivatedRoute);

  // method to create new board
  createBoard(){
    this._boardService.createBoard().pipe(
      takeUntilDestroyed(this._destroyRef)
    ).subscribe({
      next: (res) => {
        this.userBoard.set(res.data);
      },
      error: (err: IErrorResponse) => {
        console.log("err")
        this.userBoard.set(null);
        this._snackbarService.error(err.message);
      }
    })
  }

  // get board from resolver
  getBoard(){
    this.activatedRoute.data.subscribe({
      next: (data) => {
        this.userBoard.set(data['board'].data);
        this.getBoardColumns(this.userBoard()!.id);
      },
      error: (err) => {
        this.userBoard.set(null);
      }
    })
  }

  // get board columns by board id
  getBoardColumns(boardId: string){
    this._boardService.getBoardColumns(boardId).pipe(
      takeUntilDestroyed(this._destroyRef)
    ).subscribe({
      next: (res) => {
        console.log("Board Columns:", res);
      },
      error: (err: IErrorResponse) => {
        console.log("err")
        this._snackbarService.error(err.message);
      }
    })
  }

  openCreateTaskModal(){
    const boardId = this.userBoard()!.id;
    this.dialog.open(TaskFormModal, {
      width: '500px',
      data: { boardId: boardId },
      disableClose: true
    }).afterClosed().subscribe(result => {
      if (result) {
        this.getBoardColumns(boardId);
      }
    })
  }

  ngOnInit(): void {
    this.getBoard();
  }
}
