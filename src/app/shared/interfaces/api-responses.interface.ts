export interface IBaseResponse {
  message: string;
}

export interface HttpResponse extends IBaseResponse {
  message: string;
  statusCode: number;
  success: boolean;
  timestamp: string;
}

export interface IErrorResponse extends HttpResponse {
  path: string;
}

export interface ISuccessResponse<T> extends HttpResponse {
  data: T;
}
