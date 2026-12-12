# Catálogo de Películas - NativeScript Angular

Aplicación móvil desarrollada con **NativeScript y Angular** utilizando la plantilla de navegación lateral (`template-drawer-navigation-ng`). Permite visualizar, filtrar y agregar películas a un catálogo dinámico.

## Evidencias de aprendizaje y arquitectura implementada

### 1. Modularización y Enrutamiento
* **Módulo de funcionalidad (`PeliculasModule`) y submódulo de rutas (`PeliculasRoutingModule`):** Se estructuró la sección del catálogo de forma independiente utilizando carga perezosa (*lazy loading*) desde `app-routing.module.ts`.
* **Navegación nativa:** Se empleó `RouterExtensions` para gestionar el historial de vistas y el botón de retroceso (`NavigationButton`).

### 2. Componentes, Vistas y Directivas
* **Componentes nuevos:** Se crearon componentes dedicados para el listado de películas y el formulario de captura/detalle, integrados dentro del menú lateral (`RadSideDrawer`).
* **Renderizado dinámico:** Se implementó la directiva estructural `*ngFor` para iterar sobre el arreglo de películas en la interfaz.

### 3. Servicios Globales y Lógica de Plataforma
* **Servicio inyectable:** Se creó un servicio global (`providedIn: 'root'`) para centralizar los datos del catálogo y compartir el estado entre componentes.
* **Detección de plataforma:** Se utilizó la utilidad `isAndroid` de `@nativescript/core` en TypeScript para asignar valores y comportamientos específicos en dispositivos Android.

### 4. Estilos y Recursos Nativos
* **Estilos específicos por plataforma:** Se sobrescribieron reglas de diseño mediante archivos `.android.css` y `.ios.css`.
* **Íconos personalizados:** Se configuraron los recursos gráficos y el nombre de la aplicación dentro de `App_Resources/Android` y `App_Resources/iOS`.

## Ejecución del proyecto

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Ejecutar en Android:
   ```bash
   ns run android
   ```