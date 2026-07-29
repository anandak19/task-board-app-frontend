export interface IBoard{
    id: string;
    userId: string;
    createdAt: Date;
}

export interface IBoardColumn{
    id: string;
    boardId: string;
    name: string;
    createdAt: Date;
}