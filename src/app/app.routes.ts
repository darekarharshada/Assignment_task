import { Routes } from '@angular/router';
import { CustomPipeComponent } from './components/custom-pipe/custom-pipe.component';
import { FilterEmployeeComponent } from './filter-employee/filter-employee.component';
import { UserDataComponent } from './user-data/user-data.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'employee-list',
    pathMatch: 'full'
  },
  {
    path: 'user-data',
    component: UserDataComponent
  },
  {
    path: 'filter-employee',
    component: FilterEmployeeComponent
  },
  {
    path: 'custom-pipe',
    component: CustomPipeComponent
  },
  {
    path: 'employee-list',
    loadComponent: () => import('./components/employee-list/employee-list.component').then(m => m.EmployeeListComponent)
  },
  {
    path: 'file',
    loadComponent: () => import('./file-system/file-system.component').then(m => m.FileSystemComponent)
  }
];
