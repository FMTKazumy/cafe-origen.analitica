# Analítica Café Origen (v1.0)

Motor de analítica en Node.js para Café Origen. Analiza las ventas de la tienda y muestra en consola un reporte con indicadores, rankings, clientes recurrentes, producto estrella por ciudad, un combo de regalo, un cliente para enviarle un cupón y la mejor semana de ventas. Procesa 100.000 ventas en menos de un segundo. No usa librerías externas.

## Cómo ejecutarlo

Necesitas Node.js 16 o superior. Clona el repositorio y, parado en la carpeta del proyecto:

```
git clone <URL del repositorio cafe-origen-analitica>
cd cafe-origen-analitica
node src/reporte.js
```

Opciones del reporte:

- `node src/reporte.js` usa las 12 ventas de ejemplo (Día 1).
- `node src/reporte.js 100000` genera 100.000 ventas al azar y hace el reporte con ellas (cambia el número por el tamaño que quieras).
- `node src/reporte.js 100000 v0.1` hace lo mismo con las funciones originales de la v0.1 (más lentas), para comparar.

Otros comandos:

```
node src/verificar.js   (comprueba que las versiones de cada función den el mismo resultado)
node src/medir.js       (mide operaciones y tiempos de las funciones)
node src/explorar.js    (muestra los datos de ejemplo)
```

## Qué preguntas responde

- Total de plata vendida, total de unidades y ticket promedio (ignorando las ventas en 0).
- Cuál fue la venta más cara.
- Cuánto se vendió por ciudad sin importar si vienen en minúscula o con espacios.
- Cuántas unidades se vendieron por producto y los 3 productos que más plata dejaron.
- Cómo estuvo la venta en un día específico (y qué pasa si no hubo ventas ese día).
- Qué clientes compraron más de una vez.
- Cuál es el producto estrella de cada ciudad (el que más veces aparece en sus ventas).
- Qué dos productos del catálogo suman exactamente el valor de una tarjeta de regalo (por ejemplo, $87.000).
- Cuál fue el primer cliente que compró una sola vez, para enviarle un cupón de regreso.
- Cuál fue la mejor semana de ventas (siete días seguidos) de septiembre.
- Qué dos productos suman lo más cerca posible de un presupuesto sin pasarse (`parMasCercano`).

## Estructura del proyecto

```
src/
  datos.js          las 12 ventas de ejemplo
  catalogo.js       el catálogo de productos con sus precios
  ventasDiarias.js  totales diarios de septiembre (en miles de pesos)
  analitica.js      todas las funciones de cálculo
  reporte.js        el reporte final por consola
  generador.js      genera ventas y días al azar para las pruebas
  verificar.js      compara las versiones de cada función
  medir.js          mide operaciones y tiempos
  explorar.js       script inicial para ver los datos
bitacora.md         diccionario de datos, planes, trazas, mediciones, depuración y cierre
RENDIMIENTO.md      complejidad, proyección, riesgos y comparación v0.1 vs. v1.0
```

## Rendimiento

Cada función está clasificada en tiempo y memoria en `RENDIMIENTO.md`, con las mediciones, la proyección a 1.000.000 de ventas y la comparación entre la versión 0.1 y la 1.0 (con 100.000 ventas el reporte pasó de unos 56 s a menos de 0,2 s).
