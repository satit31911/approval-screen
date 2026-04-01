import { Routes } from '@angular/router';
import { IT031 } from './screens/it-03-1/it-03-1';

export const routes: Routes = [
  { 
    path: '',
    redirectTo: 'it-03-1',
    pathMatch: 'full'
  },
  { 
    path: 'it-03-1',
    component: IT031
  },
  {
    path: '**',
    redirectTo: 'it-05-1'
  }
];
