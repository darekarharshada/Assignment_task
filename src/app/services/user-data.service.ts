import { Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class UserDataService {

  constructor(private http: HttpClient) { }

    getUserData(): Observable<any>
    {
      return this.http.get('https://jsonplaceholder.typicode.com/users');
    }

}
