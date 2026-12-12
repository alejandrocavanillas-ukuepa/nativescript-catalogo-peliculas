import { Component, OnInit } from '@angular/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application } from '@nativescript/core';
import { PeliculasService, Pelicula } from '../servicios/peliculas.services';

@Component({
  standalone: false,
  selector: 'ns-peliculas-list',
  templateUrl: './peliculas-list.component.html',
  styleUrls: ['./peliculas-list.component.css'] // Carga automáticamente .android.css o .ios.css
})
export class PeliculasListComponent implements OnInit {
  peliculas: Pelicula[] = []; // Array para almacenar las películas

  constructor(private moviesService: PeliculasService) {}

  ngOnInit(): void {
    // Cargamos las peliculas existentes. Esta acción debería realizarse conectandose a una base de datos o un servicio API.
    this.peliculas = this.moviesService.getPeliculas();
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}