import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { PeliculasListComponent } from './peliculas-list.component';
import { PeliculaDetailComponent } from './pelicula-detail.component';

const routes: Routes = [
  { path: '', component: PeliculasListComponent },
  { path: 'detail/:id', component: PeliculaDetailComponent }
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule]
})
export class PeliculasRoutingModule {}