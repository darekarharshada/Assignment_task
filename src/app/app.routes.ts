import { Routes } from '@angular/router';
import { CustomPipeComponent } from './components/custom-pipe/custom-pipe.component';

export const routes: Routes = [
   {
    path: '',
    redirectTo: 'custom-pipe',
    pathMatch: 'full'
  },
   {
    path: 'custom-pipe',
    component: CustomPipeComponent
   },
   {
      path:'employee-list',
      loadComponent: () => import('./components/employee-list/employee-list.component').then(m => m.EmployeeListComponent)  
   },
   {
      path:'file',
      loadComponent: () => import('./file-system/file-system.component').then(m => m.FileSystemComponent)
   }
];
