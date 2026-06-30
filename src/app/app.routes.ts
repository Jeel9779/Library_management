import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Manage } from './pages/manage/manage';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'manage/:module', component: Manage },
];

/* :module -- It’s a dynamic value in the URL.
/manage/members
/manage/books
/manage/issued-books
Same page (ManageComponent),
different context.
 */
