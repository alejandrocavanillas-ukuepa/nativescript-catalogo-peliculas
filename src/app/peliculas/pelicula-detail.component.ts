import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { isAndroid } from '@nativescript/core';
import { PeliculasService, Pelicula } from '../servicios/peliculas.services';

@Component({
  standalone: false,
  selector: 'ns-pelicula-detail',
  templateUrl: './pelicula-detail.component.html'
})
export class PeliculaDetailComponent implements OnInit {
  pelicula: Pelicula | undefined;
  androidBadge: string = ''; // Variable que solo recibirá valor en Android

  constructor(
    private route: ActivatedRoute,
    private routerExtensions: RouterExtensions,
    private peliculasService: PeliculasService
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.params.id;
    // Obtenemos la película deseada
    this.pelicula = this.peliculasService.getPeliculaById(id);

    // Asignación exclusiva para Android
    if (isAndroid) {
      this.androidBadge = 'Disponible para descarga en Android';
    }
  }

  onBackTap(): void {
    this.routerExtensions.back();
  }
}