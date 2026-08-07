import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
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

  searchEmployees(searchText: string): Observable<Employee[]> {

    return this.http.get<Employee[]>(this.apiUrl).pipe(

      map((employees) => {

        if (!searchText.trim()) {
          return employees;
        }

        return employees.filter(employee =>
          employee.name.toLowerCase().includes(searchText.toLowerCase()) ||
          employee.department.toLowerCase().includes(searchText.toLowerCase()) ||
          employee.city.toLowerCase().includes(searchText.toLowerCase())
        );

      })

    );

  }

}
