import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly END_POINT = 'auth';
  private _http = inject(HttpClient);

  login() {}

  logout() {}
}
