import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { PeliculasRoutingModule } from './peliculas-routing.module';
import { PeliculasListComponent } from './peliculas-list.component';
import { PeliculaDetailComponent } from './pelicula-detail.component';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    PeliculasRoutingModule
  ],
  declarations: [
    PeliculasListComponent,
    PeliculaDetailComponent
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class PeliculasModule {}