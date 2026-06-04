# Laboratorio de Ingeniería Inversa y CTF

Este repositorio contiene la resolución de una serie de desafíos de ingeniería inversa y Capture The Flag (CTF).

## Contenido del Repositorio

*  `informe-laboratorio-1.pdf`: Mi informe académico detallado. Acá explico el paso a paso de cada resolución, muestro el análisis del flujo de ejecución de los programas y documento todo con capturas de pantalla.
*  `keygenMain.js`: Un script que desarrollé en Node.js. Contiene un algoritmo de validación solicitado en el *Ejercicio 1* para generar claves válidas a partir de un ID de usuario.

## Herramientas

*   **PEstudio:** Para verificar firmas (MZ), analizar niveles de entropía, revisar puntos de entrada para descartar ofuscación inicial, entre otros.
*   **dnSpy & IDA:** Para la descompilación de aplicaciones C# (.NET) y el desensamblado de ejecutables C/C++.
*   **HxD (Editor Hexadecimal):** Para el parcheo de instrucciones en memoria, alterando el comportamiento del programa de forma manual.
*   **Aperi'Solve:** Para el análisis de imágenes y la extracción de datos ocultos (Esteganografía).

> **Nota:** 
> Este laboratorio fue realizado con fines educativos y de aprendizaje dentro de un entorno controlado. Mi objetivo acá es compartir exclusivamente mi proceso analítico, la metodología aplicada y el razonamiento lógico detrás de la ingeniería inversa, siempre desde un enfoque ético.