import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ApprovisionnementListComponent } from './approvisionnements/list/list';
import { ApprovisionnementCreateComponent } from './approvisionnements/create/create';

export const routes: Routes = [
  { path: 'approvisionnements', component: ApprovisionnementListComponent },
  { path: 'approvisionnements/create', component: ApprovisionnementCreateComponent },
  { path: '', redirectTo: '/approvisionnements', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
