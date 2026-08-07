import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../model/employee.model';
import { HighlightDirective } from '../../directives/highlight.directive';
@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [FormsModule, HighlightDirective],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.scss'
})
export class EmployeeListComponent implements OnInit {
title = 'Angular Interview';
private employeeService  = inject(EmployeeService);

  employees: Employee[] = [];
  searchText:string= '';
  filteredEmployees: Employee[] = [];
isDataLoaded = false;
  ngOnInit(): void
  {
//this.loadEmployee();
  }

  loadEmployee(): void
  {
this.employeeService.getEmployees().subscribe(
 {
  next: (res)=>
  {
    this.employees = res;
    this.isDataLoaded = true;
  },
  error:(err)=>
  {
    console.error('Error loading employees', err);
  }
 })
  }

  searchEmployee(): void {

  if (!this.searchText.trim()) {

    this.filteredEmployees = [...this.employees];

    return;

  }

  // this.filteredEmployees = this.employees.filter(emp =>
  //   emp.name.toLowerCase().includes(this.searchText.toLowerCase())
  // );
  this.filteredEmployees = this.employees.filter(emp =>
    emp.name.toLowerCase().includes(this.searchText.toLowerCase())
  );

}

loadData(): void
{
  if(!this.isDataLoaded)
  {
    this.loadEmployee();
  }
}
  }

