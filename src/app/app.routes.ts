import { Routes } from '@angular/router';
import { List } from './pages/list/list';
import { Add } from './pages/add/add';
import { Edit } from './pages/edit/edit';

export const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' }, 
  
  { path: 'list', component: List },
  { path: 'add', component: Add },
  { path: 'edit/:id', component: Edit },
];