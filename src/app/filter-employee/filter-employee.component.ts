import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HtmlParser } from '@angular/compiler';
import { Subject } from 'rxjs/internal/Subject';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
@Component({
  selector: 'app-filter-employee',
  imports: [FormsModule, CommonModule],
  templateUrl: './filter-employee.component.html',
  styleUrl: './filter-employee.component.scss'
})
export class FilterEmployeeComponent implements OnInit {
 employees: any[] = [];
 searchTerm: string ='';
 private searchSubject= new Subject<string>();
  constructor(private employeeService: EmployeeService) { }
  ngOnInit(): void {
    //this.loadEmployees();
      this.searchSubject.pipe(

      debounceTime(500),

      distinctUntilChanged(),

      switchMap(searchText =>
        this.employeeService.searchEmployees(searchText)
      )

    ).subscribe({

      next: (data) => {
        this.employees = data;
      },

      error: (err) => {
        console.error(err);
      }

    });
  }
  
searchEmp(event: Event)
{
console.log("searchEmp called");
  const value=(event.target as HTMLInputElement).value;
  this.searchSubject.next(value);
}

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe(
      (employees) => {
        this.employees = employees;
      },
      (error) => {
        console.error('Error fetching employees:', error);
      }
    );

}

}