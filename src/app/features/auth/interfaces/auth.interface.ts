import { IUser } from './user.interface';

export type ILoginData = Pick<IUser, 'email' | 'password'>;

export type IAuthPayload = Pick<IUser, 'id' | 'email'>;
