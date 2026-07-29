import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { LocalStorageService } from '@core/services/local-storage/local-storage-service';
import { IAuthPayloadResponse, IAuthResponse } from '@features/auth/interfaces/api-responses.interface';
import { ILoginData } from '@features/auth/interfaces/auth.interface';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly END_POINT = 'auth';
  readonly TOKEN_KEY = 'token';

  private _http = inject(HttpClient);
  // services
  private _localStorageService = inject(LocalStorageService);
  private _router = inject(Router);

  login(loginData: ILoginData) {
    return this._http
      .post<IAuthResponse>(`${this.END_POINT}/login`, loginData)
      .pipe(tap((res) => this._localStorageService.setItem(this.TOKEN_KEY, res.data.token)));
  }

  logout() {
    this._localStorageService.removeItem(this.TOKEN_KEY);
    this._router.navigate(['/login']);
  }

  isAuthenticated() {
    return this._http.get<IAuthPayloadResponse>(`${this.END_POINT}/me`);
  }

  authToken(){
    const token = this._localStorageService.getItem(this.TOKEN_KEY);
    console.log('Token:', token); // Log the token value
    return token;
  }
}
