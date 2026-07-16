import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../model/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private http: HttpClient) { }

  private readonly apiUrl = 'data/employees.json';

  getEmployees(): Observable<Employee[]>
  {
return this.http.get<Employee[]>(this.apiUrl);
  }
}
