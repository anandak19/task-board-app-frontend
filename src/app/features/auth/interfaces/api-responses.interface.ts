import { HttpResponse, ISuccessResponse } from '@shared/interfaces/api-responses.interface';
import { IAuthPayload } from './auth.interface';

export type IAuthResponse = ISuccessResponse<{ token: string }>;

export type IAuthPayloadResponse = ISuccessResponse<IAuthPayload>;