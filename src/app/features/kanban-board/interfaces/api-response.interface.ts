import { ISuccessResponse } from "@shared/interfaces/api-responses.interface";
import { IBoard, IBoardColumn } from "./board.interface";

export type  IBoardResponse  = ISuccessResponse<IBoard>;

export type  IBoardColumnResponse  = ISuccessResponse<IBoardColumn[]>;