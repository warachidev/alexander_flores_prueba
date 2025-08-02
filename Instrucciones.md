#Prueba Técnica para Frontend Intern React
1. Objetivo de la Prueba
El objetivo de esta prueba es evaluar tus habilidades técnicas en un entorno práctico. Específicamente, buscamos valorar tu capacidad para:
Construir una aplicación funcional utilizando React.
Consumir datos de una API RESTful de manera asíncrona.
Manejar el estado de la aplicación de forma eficiente y escalable.
Escribir código limpio, bien estructurado y legible.
2. Descripción del Proyecto
Tu tarea es desarrollar una aplicación web sencilla de pronóstico del tiempo. La aplicación deberá obtener y mostrar datos del clima actual y el pronóstico para los próximos días utilizando una única fuente de datos.
API a consumir:
Open-Meteo API: Para obtener tanto el clima actual como el pronóstico.
URL: https://open-meteo.com/
3. Requisitos Funcionales
La aplicación debe cumplir con las siguientes funcionalidades mínimas:
Búsqueda de Ciudad: Un campo de texto (input) donde el usuario pueda escribir el nombre de una ciudad y un botón para iniciar la búsqueda. (Nota: Open-Meteo funciona con coordenadas de latitud y longitud. Puedes usar su API de Geocodificación o una solución similar para convertir el nombre de la ciudad en coordenadas).
Visualización del Clima Actual: Al realizar una búsqueda, la aplicación deberá mostrar la información del clima actual de la ciudad, utilizando los datos de Open-Meteo. La información a mostrar debe incluir, como mínimo:
Nombre de la ciudad.
Temperatura actual (en grados Celsius).
Velocidad del viento.
Un código o descripción del clima (ej. "Soleado", "Nublado").
Visualización del Pronóstico Extendido: En otra sección, la aplicación deberá mostrar el pronóstico del tiempo para los próximos 7 días para la misma ciudad. Para cada día, se debe mostrar:
Fecha.
Temperatura máxima y mínima.
Un ícono o descripción representativa del clima para ese día.
Manejo de Estados de Carga y Error: La interfaz debe comunicar al usuario cuándo se está realizando una petición a la API (estado de carga) y manejar posibles errores (ej. ciudad no encontrada, fallo en la red), mostrando un mensaje apropiado.

4. Requisitos Técnicos
Diseño y Estilos: El diseño de la interfaz (UI/UX) es de libre elección. No serás evaluado por la complejidad o belleza del diseño, sino por la funcionalidad y la usabilidad. Puedes usar CSS plano, CSS Modules, Styled Components, Tailwind CSS o cualquier otra librería de tu preferencia.
5. Criterios de Evaluación
Analizaremos tu proyecto prestando especial atención a los siguientes puntos:
Cumplimiento de los requisitos: ¿La aplicación cumple con todas las funcionalidades y requisitos técnicos descritos?
Lógica y Estructura de Componentes en React: Claridad, reutilización y correcta composición de los componentes.
Elección e Implementación de la Estrategia de Manejo de Estado: Correcta implementación de la solución elegida y justificación de su uso.
Manejo de Asincronía y APIs: Correcta integración con la API de Open-Meteo. Buen manejo de los estados de carga (loading), éxito (success) y error (error).
Calidad del Código: Código limpio, legible, bien comentado (cuando sea necesario) y una estructura de proyecto organizada.
Puntos Extra (Opcional)
Estos puntos no son obligatorios, pero sumarían valor a tu entrega:
Implementación con TypeScript.
Creación de tests unitarios (usando Jest o React Testing Library).
Diseño responsive que se adapte a dispositivos móviles.
Persistencia de la última ciudad buscada en el localStorage.
Utiliza componentes funcionales y Hooks de React.
Elegir e implementar una solución de manejo de estado que consideres apropiada para la escala de esta aplicación. Puedes usar librerías como Redux (con Redux Toolkit), Zustand, o el Context API de React, según tu criterio. Lo importante es que la gestión del estado sea clara, eficiente y que puedas justificar tu elección.
Manual de usuario en la documentación
6. Instrucciones de Entrega
Sube tu código a un repositorio público en GitHub.
Asegúrate de que el repositorio incluya un archivo README.md
Envíanos el enlace a tu repositorio respondiendo al correo de invitación.
La fecha límite para la entrega es el domingo, 3 de agosto de 2025, a las 12:00 (mediodía), hora de Bolivia (BOT).
