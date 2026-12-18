# Rendimiento del motor de analítica Café Origen (v1.0)

Documento técnico del rendimiento de las funciones de `src/analitica.js`. Notación Big O con n = número de ventas. Las mediciones salen de `node src/medir.js` y de `node src/reporte.js` (MiniRetos 5 a 12), con datos de `src/generador.js`.

## Tabla de funciones

| Función | Qué hace | Tiempo | Espacio | Justificación | Medido con 10.000 ventas |
|---|---|---|---|---|---|
| `valorVenta` | Multiplica cantidad por precio de una venta | O(1) | O(1) | Una sola multiplicación, sin ciclos | 1 operación (0,001 ms) |
| `primeraVenta` | Devuelve la venta de la posición 0 | O(1) | O(1) | Acceso directo por índice | 1 paso (0,002 ms) |
| `totalVendido` | Suma el valor de las ventas con cantidad > 0 | O(n) | O(1) | Un `for...of` que visita cada venta una vez; solo un acumulador | 10.000 pasos (0,581 ms) |
| `unidadesVendidas` | Suma las unidades de las ventas con cantidad > 0 | O(n) | O(1) | Un `for...of`; solo un acumulador | 0,379 ms |
| `ventaMayor` | Devuelve la venta de mayor valor | O(n) | O(1) | Un `for...of` que compara con `mayor`; guarda una sola referencia | 10.000 pasos (0,459 ms) |
| `ticketPromedio` | Total dividido entre las ventas válidas | O(n) | O(1) | Un `for...of` con dos contadores | 0,227 ms |
| `ventasPorCiudad` | Total vendido en una ciudad (limpia mayúsculas y espacios) | O(n) | O(1) | Un `for...of`; `trim` y `toLowerCase` son por venta | 10.000 pasos (0,483 ms) |
| `totalVendidoM` | Lo mismo que `totalVendido` con `filter`, `map` y `reduce` | O(n) | O(n) | Tres métodos seguidos; `filter` y `map` crean arreglos de hasta n | 0,458 ms |
| `unidadesVendidasM` | Lo mismo que `unidadesVendidas` con métodos | O(n) | O(n) | `filter` y `map` crean arreglos de hasta n | 0,442 ms |
| `ventasPorCiudadM` | Lo mismo que `ventasPorCiudad` con métodos | O(n) | O(n) | `filter` y `map` crean arreglos de hasta n | 0,531 ms |
| `totalPorCiudad` | Total vendido agrupado por ciudad (diccionario) | O(n) | O(n) | `filter` crea un arreglo de hasta n y `reduce` visita cada venta; el diccionario solo tiene una llave por ciudad | 1,583 ms |
| `unidadesPorProducto` | Unidades vendidas agrupadas por producto | O(n) | O(n) | `filter` crea un arreglo de hasta n; `reduce` agrupa | 0,645 ms |
| `topProductosPorValor` | Los k productos que más dinero dejaron | O(n + p log p) | O(n) | `[...ventas]` copia n ventas, `filter` crea otro arreglo, `reduce` agrupa y `sort` ordena los p productos distintos (p es pequeño, así que queda O(n)) | 0,712 ms |
| `ventasDelDia` | Devuelve las ventas de una fecha | O(n) | O(n) | `filter` recorre las n ventas; el resultado puede traer las n | 0,248 ms |
| `clientesRecurrentes` | Clientes que compraron más de una vez | O(n²) | O(n) | Dos ciclos anidados (n(n-1)/2 comparaciones) y `includes` recorre el arreglo `recurrentes`; este arreglo puede llegar a n/2 clientes | 408,7 ms |
| `totalCiudadCadena` | Total de una ciudad con `map`, `filter`, `map` y `reduce` | O(n) | O(n) | 4 recorridos (4n se simplifica a n); crea 3 arreglos y n objetos copiados | 1,264 ms |
| `totalCiudadUnaPasada` | Total de una ciudad con un solo `for...of` | O(n) | O(1) | 1 recorrido, sin arreglos intermedios | 0,492 ms |
| `clientesRecurrentesSet` | Clientes que compraron más de una vez, con un Set de vistos y otro de recurrentes | O(n) | O(n) | Un `for...of`; `has` y `add` son consultas directas; el Set de vistos guarda hasta n clientes | 0,868 ms |
| `comprasPorCliente` | Map con el número de compras de cada cliente | O(n) | O(n) | Un `for...of` con `has`, `get` y `set`; el Map guarda hasta n clientes | incluida en `clientesRecurrentesMap` |
| `clientesRecurrentesMap` | Clientes con más de una compra, a partir de `comprasPorCliente` | O(n) | O(n) | Un recorrido de las ventas y otro del Map (a lo sumo n clientes) | 1,354 ms |
| `comboRegalo` | Primer par de productos cuya suma es el valor, probando todos los pares | O(n²) | O(1) | Dos ciclos anidados: n(n-1)/2 sumas | 103,352 ms (10.000 productos, sin solución) |
| `comboRegaloOptimizado` | Lo mismo con un Map de precios ya vistos | O(n) | O(n) | Un recorrido; para cada producto pregunta con `has` si ya apareció el complemento (valor - precio) | 1,381 ms (10.000 productos, sin solución) |
| `productoEstrellaPorCiudad` | Producto que más aparece en cada ciudad | O(n) | O(n) | Un recorrido para contar con un Map por ciudad y otro por los conteos (a lo sumo n pares ciudad-producto) | 2,543 ms |
| `primerClienteUnico` | Primer cliente que aparece una sola vez | O(n) | O(n) | Dos recorridos (2n se simplifica a n); el Map guarda hasta n clientes | 0,662 ms |
| `mejorSemanaBruta` | Mejor bloque de k días seguidos, sumando cada bloque desde cero | O(n·k) | O(1) | n-k+1 bloques y k sumas por bloque | 0,106 ms (10.000 días, k = 7) |
| `mejorSemana` | Lo mismo con ventana deslizante | O(n) | O(1) | Suma la primera ventana y luego una suma y una resta por paso | 0,024 ms (10.000 días, k = 7) |
| `parMasCercano` | Dos precios cuya suma se acerca más al presupuesto sin pasarse | O(n log n) | O(n) | El `sort` numérico (O(n log n)) domina; los dos punteros recorren el arreglo una vez (O(n)); la copia ordenada ocupa O(n) | 2,240 ms (10.000 precios) |

Las versiones `totalVendidoContador`, `ventaMayorContador` y `totalPorCiudadContador` son copias de `totalVendido`, `ventaMayor` y `ventasPorCiudad` con un contador de pasos, así que tienen su misma complejidad.

Los tiempos son el promedio de 20 repeticiones en ms (las funciones de catálogo y de días se midieron con 10.000 productos, precios o días); cambian un poco de una corrida a otra y de un computador a otro, lo que se mantiene es cómo crecen.

## Proyección

Estimación con 1.000.000 de ventas, a partir de las mediciones con 10.000.

- **Funciones O(n):** n crece 100 veces, así que el tiempo se multiplica por 100 (por ejemplo `totalVendido`: 0,581 ms * 100 = 58 ms; `totalPorCiudad`: 1,583 ms * 100 = 158 ms; `topProductosPorValor`: 71 ms; `totalCiudadCadena`: 126 ms; `totalCiudadUnaPasada`: 49 ms).
- **Funciones O(1):** siguen en lo mismo (`valorVenta` y `primeraVenta`).
- **Versiones lineales de clientes recurrentes (v1.0):** `clientesRecurrentesSet` con 10.000 ventas tarda 0,868 ms, así que con 1.000.000 serían unos 87 ms; `clientesRecurrentesMap`, unos 135 ms. Con 100.000 ventas se midieron entre 18 y 56 ms.
- **`clientesRecurrentes` O(n²):** el tiempo se multiplica por 100² = 10.000. Con las mediciones del MiniReto 6: de 16.000 ventas (1,064 s) saldrían unos 4.156 s (69 minutos). Con 100.000 ventas la estimé en 41,6 s y la ejecución real dio 56,9 s, así que corrigiendo con ese dato: 56,9 s * 100 = 5.690 s, unos **95 minutos**. No se ejecutó con 1.000.000.

| Reporte | Con 10.000 ventas | Con 1.000.000 de ventas (estimado) |
|---|---|---|
| Reporte general (`reporte.js`: resumen, ciudades, productos, top 3 y día) | unos 5 ms (suma de las funciones que usa) | unos 0,5 s |
| Reporte de clientes recurrentes | 408,7 ms | unos 95 minutos |
| Reporte completo v1.0 (`reporte.js`, 10 secciones) | 46 ms | unos 1,5 s (143 ms con 100.000 ventas, multiplicado por 10) |

## Riesgos

De mayor a menor riesgo cuando crecen los datos. El criterio es primero cómo crece el tiempo, después cómo crece la memoria y al final el tiempo medido.

1. **`clientesRecurrentes` y `comboRegalo`**: O(n²) en tiempo. Si los datos se duplican, el tiempo se cuadruplica, y en el peor caso `includes` acerca a `clientesRecurrentes` a n³. `clientesRecurrentes` era la única que no escalaba a 1.000.000; en v1.0 el reporte ya no la usa (la reemplaza `clientesRecurrentesMap`), y `comboRegalo` trabaja sobre un catálogo chico y también tiene reemplazo (`comboRegaloOptimizado`).
2. **`totalPorCiudad`, `topProductosPorValor`, `unidadesPorProducto`, `ventasDelDia`, `totalCiudadCadena`, las versiones `M`, `clientesRecurrentesSet`, `clientesRecurrentesMap`, `productoEstrellaPorCiudad`, `primerClienteUnico`, `comboRegaloOptimizado` y `parMasCercano` (O(n log n))**: O(n) en tiempo y O(n) en memoria. Aguantan 1.000.000 en tiempo, pero cada llamada crea arreglos del tamaño de los datos, y el servidor tiene poca memoria. `totalPorCiudad` y `topProductosPorValor` son las que más tiempo usan.
3. **`totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`, `totalCiudadUnaPasada`, `mejorSemana` y `mejorSemanaBruta` (O(n·k))**: O(n) en tiempo y O(1) en memoria. El tiempo crece parejo con los datos y no gastan memoria extra.
4. **`valorVenta` y `primeraVenta`**: O(1), no cambian con n.

## Plan de optimización

Para `clientesRecurrentes` (la de mayor riesgo en la v0.2), la idea que se planteó y luego se implementó:

- **¿Qué trabajo se repite?** Cada venta se compara con todas las que vienen después, aunque ese cliente ya se haya visto, y `includes` vuelve a recorrer la lista de recurrentes cada vez que hay una coincidencia.
- **¿Qué información se podría guardar para no buscarla de nuevo?** Un registro de los clientes que ya aparecieron (un diccionario o conjunto con una llave por cliente). Así, al leer cada venta una sola vez, se mira si su cliente ya estaba en el registro (búsqueda directa, sin recorrer nada): si estaba, se marca como recurrente; si no, se agrega.
- **Resultado:** implementado en el MiniReto 9 con `clientesRecurrentesSet` y `clientesRecurrentesMap`: una sola pasada, O(n) en tiempo y O(n) en memoria (el registro de clientes), en vez de O(n²). Con 100.000 ventas pasó de 56,9 s a unos 20 a 55 ms.

## Comparación v0.1 vs. v1.0

Tiempo total de `node src/reporte.js <n>` (v1.0, funciones optimizadas) contra `node src/reporte.js <n> v0.1` (las mismas secciones con las funciones originales: `clientesRecurrentes`, `comboRegalo` y `mejorSemanaBruta`). Medido con ventas generadas por `src/generador.js`.

| Ventas | Reporte v0.1 | Reporte v1.0 | Mejora |
|---|---|---|---|
| 10.000 | 501 a 510 ms (3 corridas) | 46 a 47 ms (3 corridas) | unas 11 veces más rápido |
| 100.000 | 56.241 ms, unos 56 s (1 corrida) | 142 a 164 ms (3 corridas) | unas 390 veces más rápido |

- **v0.1:** al pasar de 10.000 a 100.000 ventas el tiempo se multiplicó por unas 110, cerca de las 100 veces que se esperan de O(n²). Casi todo el tiempo es `clientesRecurrentes`.
- **v1.0:** el tiempo crece mucho menos que 10 veces (de unos 46 ms a unos 144 ms) porque con pocos datos pesa la parte fija del reporte (arranque de Node, secciones sobre el catálogo y los días); a medida que crece n, el trabajo que domina es lineal.
- **Criterio de la entrega:** `node src/reporte.js 100000` muestra las 10 secciones en menos de 0,2 s (el límite era 5 s).
- Ninguna función que usa el reporte final es O(n²). `clientesRecurrentes`, `comboRegalo` y `mejorSemanaBruta` quedan en el motor como referencia y solo se ejecutan con el parámetro `v0.1`.
