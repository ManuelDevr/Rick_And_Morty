# Rick and Morty Explorer

Esta página es un explorador interactivo de la serie "Rick and Morty" que usa la API pública de Rick and Morty para mostrar personajes, ubicaciones y episodios.

## ¿Qué hace esta página?

- Muestra un listado de personajes con información cargada desde la API.
- Permite buscar personajes por nombre.
- Permite filtrar personajes por estado: "Alive", "Dead" y "Unknown".
- Incluye navegación para cambiar entre tres secciones:
  - `Characters`
  - `Locations`
  - `Episodes`
- Usa desplazamiento infinito para cargar más resultados automáticamente cuando se llega al final de la página.
- Muestra un indicador de carga mientras se obtienen más datos.

## Archivos principales

- `index.html`: estructura de la página y navegación.
- `css/styles.css`: estilos visuales y diseño de la aplicación.
- `js/api.js`: funciones que llaman a la API de Rick and Morty.
- `js/app.js`: lógica de la aplicación, carga de datos, filtros y actualización de la interfaz.

## API usada

- `https://rickandmortyapi.com/api`

## Cómo usar

1. Abrir `index.html` en el navegador.
2. Usar la barra de búsqueda para encontrar personajes.
3. Usar el filtro de estado para refinar los resultados.
4. Cambiar entre las pestañas de personajes, ubicaciones y episodios.
