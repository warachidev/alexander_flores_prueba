# WeatherApp - Prueba Técnica

Este proyecto es una aplicación de clima desarrollada como parte de una prueba técnica.

**Postulante:** Alexander Rodrigo Flores Guarachi

## 📝 Descripción

WeatherApp es una aplicación web que permite a los usuarios buscar el pronóstico del tiempo para cualquier ciudad del mundo. Muestra las condiciones climáticas actuales y un pronóstico para los próximos 7 días. La interfaz es limpia, moderna y responsiva, construida con React y Tailwind CSS.

## ✨ Características

-   **Búsqueda de Ciudades:** Busca y muestra una lista de ciudades que coinciden con la consulta del usuario.
-   **Clima Actual:** Muestra la temperatura actual, la velocidad del viento y una descripción del clima con un ícono representativo.
-   **Pronóstico Extendido:** Presenta el pronóstico del tiempo para los próximos 7 días, incluyendo temperaturas mínimas y máximas.
-   **Diseño Responsivo:** La interfaz se adapta a diferentes tamaños de pantalla, mostrando una sola columna en dispositivos móviles y dos columnas en escritorios.
-   **Interfaz Intuitiva:** Barra de búsqueda fija en la parte superior para un acceso rápido y una experiencia de usuario fluida.

## 🚀 Tecnologías Utilizadas

-   **Frontend:**
    -   [React](https://reactjs.org/)
    -   [Vite](https://vitejs.dev/)
    -   [Tailwind CSS](https://tailwindcss.com/)
-   **APIs:**
    -   [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) para la búsqueda de ciudades.
    -   [Open-Meteo Weather Forecast API](https://open-meteo.com/en/docs) para los datos del clima.

## ⚙️ Instalación y Puesta en Marcha

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

1.  **Clona el repositorio:**
    ```bash
    git clone https://github.com/tu-usuario/alexander_flores_prueba.git
    cd alexander_flores_prueba
    ```

2.  **Instala las dependencias:**
    ```bash
    npm install
    ```

3.  **Ejecuta el servidor de desarrollo:**
    ```bash
    npm run dev
    ```


## 📂 Estructura del Proyecto

El proyecto está organizado de la siguiente manera:

```
alexander_flores_prueba/
├── public/
│   └── weather.svg         # Favicon
├── src/
│   ├── components/         # Componentes de React reutilizables
│   ├── context/            # Contexto de React para el manejo de estado
│   ├── hooks/              # Hooks personalizados
│   ├── services/           # Lógica para interactuar con APIs externas
│   ├── App.jsx             # Componente principal de la aplicación
│   ├── index.css           # Estilos de Tailwind CSS
│   └── main.jsx            # Punto de entrada de la aplicación
├── index.html
├── package.json
└── README.md