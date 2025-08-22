import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';


export interface UserRegister{
  name: string;
  email: string;
  password: string;
  description : string;
  password_confirmation: string;
}

export interface UserLogin{
  email:string;
  password:string;
}
export interface LoginResponse {
  token: string;  // match what your Laravel API returns
}
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  apiUrl = "http://localhost:8000/api";
  constructor(private http : HttpClient) { }

  public register(request : UserRegister){
    return this.http.post(`${this.apiUrl}/register`, request);
  }

  public login(request: UserLogin): Observable<LoginResponse> {
  return this.http.post<LoginResponse>(`${this.apiUrl}/login`, request).pipe(
    tap(response => {
      // store token in localStorage
      localStorage.setItem('sanctum_token', response.token);
    })
  );
}
  public isLoggedIn():boolean{
    return !!localStorage.getItem('sanctum_token');
  }
}
