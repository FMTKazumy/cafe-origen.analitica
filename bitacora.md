BITACORA Mini reto 1 | Semana 1 | día 1 | 20/11/2026

**Diccionario de datos (ventas):**
Cada registro del arreglo ventas representa una venta individual con 7 propiedades:
- id (number): Número identificador único de la venta (del 1 al 12).
- fecha (string): Fecha en que se hizo la venta en formato "AAAA-MM-DD".
- cliente (string): Código que identifica al cliente (ej. "C01", "C02").
- producto (string): Nombre del café o accesorio vendido con su presentación.
- ciudad (string): Ciudad donde se realizó la compra.
- cantidad (number): Cantidad de unidades vendidas en esa factura.
- precio (number): Valor unitario de cada producto en pesos (sin puntos ni comas).

**Casos borde detectados en los datos:**
1. Ciudad escrita en minúscula en el registro id 5 ("medellín" en vez de "Medellín"):
   - Decisión: Antes de filtrar o agrupar por ciudad, convertir los textos con .toLowerCase() (o unificar la primera letra en mayúscula) para que el programa no cuente "Medellín" y "medellín" como dos ciudades diferentes.

2. Venta con cantidad 0 en el registro id 8 ("Origen Huila 500 g", cantidad: 0):
   - Decisión: Tenerlo en cuenta al calcular totales o promedios; si se buscan ventas reales, filtrar que cantidad > 0 para que una compra en 0 no afecte los conteos.

3. Clientes y productos repetidos en varias filas (ej. el cliente "C01" aparece 3 veces y "Origen Huila 500 g" aparece 4 veces):
   - Decisión: No contar el largo del arreglo (.length) como si fueran clientes o productos únicos; usar estructuras para agrupar o evitar duplicados cuando se pidan totales por cliente o producto.

4. Índices de JavaScript vs posición humana:
   - Decisión: Como en JS los arreglos arrancan en 0, el primer elemento es ventas[0], el último es ventas[ventas.length - 1] y el cuarto registro de la tabla está en ventas[3].

BITACORA Mini reto 2 | Semana 1 | día 1 | 20/11/2026

**Plan antes de tirar código (Pseudocódigo):**

1. valorVenta(venta)
   - Esta no lleva ciclo. Solo recibe una venta, multiplica cantidad * precio y devuelve eso. La voy a reutilizar en casi todas las demás para no repetir esa multiplicación por todo lado.

2. totalVendido(ventas)
   - Inicio: Arranco un acumulador en 0 (total = 0).
   - Recorrido: Recorro ventas con for...of.
   - Condición: Solo sumo si cantidad > 0 (por el id 8 que tiene cantidad 0, aunque si multiplico 0 por precio igual da 0, mejor filtrar de una vez).
   - Acumulo: Le voy sumando lo que me devuelva valorVenta(venta) a total. Al final retorno total.

3. unidadesVendidas(ventas)
   - Inicio: La variable del acumulador se inicializa en 0 (totalUnidades = 0).
   - Recorrido: Recorro cada venta del arreglo.
   - Condición: Si venta.cantidad > 0 (para no contar filas en cero o negativas por error).
   - Acumulo: Sumo venta.cantidad a totalUnidades y al salir del ciclo lo devuelvo.

4. ventaMayor(ventas)
   - Inicio: Primero reviso si el arreglo viene vacío (length === 0), si sí, devuelvo null de una. Si hay datos, agarro el primer elemento (ventas[0]) como mi mayor temporal.
   - Recorrido: Paso por cada venta de la lista.
   - Condición: Comparo si valorVenta(venta) es más grande que valorVenta(mayor).
   - Actualizo: Si le gana, reemplazo mayor por esa venta nueva. Ojo: devuelvo todo el objeto mayor, no solo el número de plata.

5. ticketPromedio(ventas)
   - Inicio: Necesito dos variables en 0: totalDinero = 0 y un contador ventasValidas = 0.
   - Recorrido: Recorro ventas.
   - Condición: Si venta.cantidad > 0 (las que sí cuentan como venta real).
   - Acumulo: Sumo valorVenta(venta) a totalDinero y le sumo 1 a ventasValidas.
   - Cierre: Antes de dividir, reviso si ventasValidas === 0 para devolver 0 y que no me salga NaN. Si hay ventas, devuelvo totalDinero / ventasValidas.

6. ventasPorCiudad(ventas, ciudad)
   - Inicio: Limpio la ciudad que me pasan con .trim().toLowerCase() para evitar líos con espacios o mayúsculas, y arranco totalCiudad = 0.
   - Recorrido: Recorro cada venta.
   - Condición: Limpio también venta.ciudad igual (.trim().toLowerCase()) y miro si coincide con la ciudad buscada (esto arregla lo del id 5 que dice "medellín" en minúscula).
   - Acumulo: Si coinciden, sumo valorVenta(venta) a totalCiudad. Retorno totalCiudad.

**¿Qué hago si me pasan un arreglo vacío []?**
- En las de sumar o contar (totalVendido, unidadesVendidas, ticketPromedio, ventasPorCiudad) voy a devolver 0, porque si no se vendió nada, el total es cero.
- En ventaMayor([]) devuelvo null porque ahí se espera un registro (objeto) y si no hay ventas pues no existe ningún registro ganador.


Tablas de traza manual

Para probar que la lógica no falle con datos raros, tomé una muestra rápida de 3 registros parecidos a los de datos.js:
- Venta A: id 1 | Medellín | cant: 2 | precio: 35000 (valor: 70000)
- Venta B: id 5 | medellín (en minúscula) | cant: 1 | precio: 40000 (valor: 40000)
- Venta C: id 8 | Bogotá | cant: 0 | precio: 30000 (valor: 0)

1. Traza para ticketPromedio(ventas):
Aquí quiero ver que no me cuente la venta C (cantidad 0) al dividir.

Vuelta | Registro que miro | ¿cantidad > 0? | total (plata) | ventasValidas (contador)
Inicio | ninguno | - | 0 | 0
1 | Venta A (cant 2) | Sí | 70000 | 1
2 | Venta B (cant 1) | Sí | 110000 | 2
3 | Venta C (cant 0) | No, la salta | 110000 | 2

Cierre: Como ventasValidas no es 0 (dio 2), divido 110000 / 2 = 55000. Todo bien.

2. Traza para ventasPorCiudad(ventas, "  MEDELLÍN "):
Aquí pruebo que agarre tanto la Venta A como la B aunque vengan escritas distinto y con espacios.
Antes del ciclo: ciudadBuscada queda limpia como "medellín", y total arranca en 0.

Vuelta | Registro que miro | ciudadVenta limpia | ¿Coincide y cant > 0? | total acumulado
Inicio | ninguno | - | - | 0
1 | Venta A ("Medellín", cant 2) | "medellín" | Sí | 70000
2 | Venta B ("medellín", cant 1) | "medellín" | Sí | 110000
3 | Venta C ("Bogotá", cant 0) | "bogotá" | No | 110000

Cierre: Devuelve 110000. Si no hubiera puesto el toLowerCase, la Venta B se habría perdido y habría dado 70000.


BITACORA Mini reto 3 | Semana 1 | día 1

**Las 5 preguntas por cada función:**

1. totalVendidoM(ventas):
   - ¿Qué recorro?: El arreglo ventas.
   - ¿Qué filtro?: Las ventas válidas donde cantidad > 0.
   - ¿Qué transformo?: Cada objeto venta a su valor numérico usando valorVenta(v).
   - ¿Qué acumulo?: La suma total de esos valores arrancando en 0 con reduce.
   - ¿Cómo agrupo?: No aplica, devuelve un solo número total.

2. unidadesVendidasM(ventas):
   - ¿Qué recorro?: El arreglo ventas.
   - ¿Qué filtro?: Ventas con cantidad > 0.
   - ¿Qué transformo?: Cada objeto venta a solo su número de cantidad.
   - ¿Qué acumulo?: La suma de todas las cantidades empezando desde 0.
   - ¿Cómo agrupo?: No aplica, devuelve un número.

3. ventasPorCiudadM(ventas, ciudad):
   - ¿Qué recorro?: El arreglo ventas.
   - ¿Qué filtro?: Que la ciudad (limpia con trim y toLowerCase) coincida con la ciudad buscada y cantidad > 0.
   - ¿Qué transformo?: Las ventas filtradas a su valor en plata con valorVenta(v).
   - ¿Qué acumulo?: La suma de plata de esa ciudad iniciando en 0.
   - ¿Cómo agrupo?: No aplica, filtra una sola ciudad y devuelve el total.

4. totalPorCiudad(ventas):
   - ¿Qué recorro?: El arreglo ventas.
   - ¿Qué filtro?: Ventas válidas (cantidad > 0).
   - ¿Qué transformo?: Normalizo el nombre de la ciudad (limpiando espacios y mayúsculas) para que "Medellín" y "medellín" queden iguales.
   - ¿Qué acumulo?: Voy sumando valorVenta(v) dentro de cada llave del objeto acumulador.
   - ¿Cómo agrupo?: Uso un objeto vacío {} como diccionario donde cada clave es el nombre de la ciudad.

5. unidadesPorProducto(ventas):
   - ¿Qué recorro?: El arreglo ventas.
   - ¿Qué filtro?: Ventas con cantidad > 0.
   - ¿Qué transformo?: No transformo el texto del producto, uso su nombre directo como llave.
   - ¿Qué acumulo?: Sumo v.cantidad en la propiedad correspondiente de cada producto.
   - ¿Cómo agrupo?: Uso un objeto diccionario {} agrupando por v.producto.

6. topProductosPorValor(ventas, k):
   - ¿Qué recorro?: Una copia del arreglo [...ventas] para no dañar el orden original.
   - ¿Qué filtro?: Ventas con cantidad > 0.
   - ¿Qué transformo?: El diccionario de totales lo paso a un arreglo de objetos { producto, total } con Object.entries y map, luego lo ordeno con sort de mayor a menor y corto los k primeros con slice(0, k).
   - ¿Qué acumulo?: El dinero total generado por cada producto.
   - ¿Cómo agrupo?: Primero agrupo en un objeto diccionario por producto con reduce antes de ordenar.

BITACORA Mini reto 4 | Semana 1 | día 1

**Registro de depuración sistemática (Errores reportados por la gerente):**

1. Error 1: "Bogotá aparecía dos veces en el reporte por ciudad"
   - Síntoma: Al agrupar ventas por ciudad, salían grupos separados como "Bogotá" y "Bogotá " (o "Medellín" y "medellín").
   - Entrada que lo produce: Registros donde el campo ciudad tiene espacios extra al final o diferencias de mayúsculas/minúsculas (como el id 5 con "medellín"; en datos.js solo está ese, el "Bogotá " con espacio lo armé en verificar.js).
   - Hipótesis: Si se usa v.ciudad directamente como llave del diccionario sin limpiarlo, JavaScript trata "Bogotá" y "Bogotá " como claves distintas.
   - Prueba realizada: En verificar.js armé 4 ventas de prueba con "Bogotá", "Bogotá ", "medellín" y "Medellín". Agrupando con v.ciudad directo, Object.keys() dio 4 grupos: [ 'Bogotá', 'Bogotá ', 'medellín', 'Medellín' ]. Con totalPorCiudad dio solo 2: [ 'Bogotá', 'Medellín' ].
   - Causa y corrección: La causa era comparar cadenas crudas. En mi versión ya estaba prevenido porque normalizo cada ciudad con v.ciudad.trim().toLowerCase() y capitalizo la primera letra antes de agrupar en el objeto acumulador.

2. Error 2: "El ticket promedio daba NaN cuando filtraba un día sin ventas"
   - Síntoma: Al consultar una fecha sin registros (ej. 2026-12-25), ticketPromedio devolvía NaN en lugar de 0.
   - Entrada que lo produce: Un arreglo vacío [] devuelto por ventasDelDia(ventas, '2026-12-25').
   - Hipótesis: Al no haber ventas válidas, el contador ventasValidas queda en 0 y al hacer total / ventasValidas se ejecuta una división 0 / 0, que en JS da NaN.
   - Prueba realizada: En verificar.js copié ticketPromedio sin la guarda y le pasé ventasDelDia(ventas, '2026-12-25'), que es un arreglo vacío: devolvió NaN. Con la guarda (ticketPromedio) devuelve 0.
   - Causa y corrección: Faltaba validar el divisor antes de dividir. En mi función ticketPromedio ya incluí la guarda if (ventasValidas === 0) return 0 antes de hacer la división, logrando que el reporte muestre $0 de forma limpia.


BITACORA Mini reto 5 | Semana 1 | día 2 | 02/12/2026

**Predicción antes de correr las pruebas:**
Antes de ejecutar medir.js, mi apuesta es que las funciones que tienen ciclo for...of (totalVendido, ventaMayor y totalPorCiudad) van a dar exactamente la misma cantidad de pasos que el tamaño de n (si meto 100 ventas, hacen 100 vueltas; si meto 100.000, hacen 100.000 vueltas) porque tienen que revisar la lista completa sí o sí. En cambio, primeraVenta va a dar siempre 1 paso porque entra directo a la posición 0 sin recorrer nada.

**Resultados reales al correr node src/medir.js:**

n (ventas) | totalVendido | ventaMayor | totalPorCiudad | primeraVenta
100 | 100 | 100 | 100 | 1
1000 | 1000 | 1000 | 1000 | 1
10000 | 10000 | 10000 | 10000 | 1
100000 | 100000 | 100000 | 100000 | 1

**¿Qué pasa cuando el tamaño de datos se multiplica por 10?**
Se cumplió tal cual la predicción. Cada vez que multiplico los datos por 10 (de 100 a 1.000, de 1.000 a 10.000 y de 10.000 a 100.000), el número de operaciones en totalVendido, ventaMayor y totalPorCiudad también se multiplica exactamente por 10. Mientras tanto, primeraVenta ni se entera de que la lista creció y sigue haciendo 1 sola operación.

**Clasificación en notación Big O:**
- O(1) - Tiempo constante: primeraVenta(ventas). No importa si la cafetería tiene 100 o 100.000 facturas, siempre tarda lo mismo (1 paso) porque accede directo al primer elemento por índice.
- O(n) - Tiempo lineal: totalVendido, ventaMayor y totalPorCiudad. El esfuerzo crece en proporción directa al tamaño de entrada (n), porque para saber el total, el mayor o filtrar por ciudad toca visitar cada registro uno por uno hasta el final.


BITACORA Mini reto 6 | Semana 1 | día 2 | 
**Verificación con los 12 datos del Día 1:**
Agregué clientesRecurrentes(ventas) a analitica.js tal como la escribió mi compañero y la probé con datos.js. Devuelve [ 'C01', 'C02', 'C03' ], que son los tres clientes que aparecen más de una vez (C01 en los id 1, 4 y 11; C02 en los id 2 y 7; C03 en los id 3 y 9). Es correcta, el problema no es el resultado sino cuánto se demora.

**Traza con 5 ventas:**
Clientes en orden: [C01, C02, C01, C03, C02] (posiciones 0 a 4).

Vuelta i | j | Compara | ¿Mismo cliente? | recurrentes
0 | 1 | C01 con C02 | No | []
0 | 2 | C01 con C01 | Sí, y no estaba: lo agrega | [C01]
0 | 3 | C01 con C03 | No | [C01]
0 | 4 | C01 con C02 | No | [C01]
1 | 2 | C02 con C01 | No | [C01]
1 | 3 | C02 con C03 | No | [C01]
1 | 4 | C02 con C02 | Sí, y no estaba: lo agrega | [C01, C02]
2 | 3 | C01 con C03 | No | [C01, C02]
2 | 4 | C01 con C02 | No | [C01, C02]
3 | 4 | C03 con C02 | No | [C01, C02]

Total: 10 comparaciones (4 + 3 + 2 + 1).

Generalizando: la primera venta se compara con las n-1 siguientes, la segunda con n-2, y así hasta la última, que no se compara con nada. Eso es (n-1) + (n-2) + ... + 1 = n(n-1)/2 comparaciones. Con n = 5 da 5*4/2 = 10, que coincide con la traza. Esto pasa siempre, haya o no clientes repetidos, porque el ciclo de adentro siempre se recorre completo.

**Tiempos medidos (console.time y console.timeEnd, generador del MiniReto 5):**

n | Tiempo | Veces que creció frente al anterior
1.000 | 7,8 ms | -
2.000 | 16,0 ms | 2,1
4.000 | 66,7 ms | 4,2
8.000 | 328,8 ms | 4,9
16.000 | 1.064 ms | 3,2

Corrí la medición dos veces más y salieron valores parecidos (por ejemplo, 16.000 dio 1.039 ms y 1.152 ms).

**¿Qué pasa con el tiempo cuando n se duplica?**
En promedio se multiplica por 4 (en los tamaños pequeños sale menos, probablemente porque el tiempo es tan corto que se mezcla con el calentamiento de Node). Esto es lo que se espera de O(n²): si n se multiplica por 2, n² se multiplica por 2² = 4. Si el tiempo fuera lineal, solo se duplicaría.

**Estimación para 100.000 y 1.000.000 de ventas (a partir de los 16.000):**
Del tamaño 16.000 a 100.000 n crece 6,25 veces, así que el tiempo crece 6,25² = 39,06 veces: 1,064 s * 39,06 = unos 41,6 s.
Para 1.000.000, n crece 62,5 veces y el tiempo 62,5² = 3.906 veces: 1,064 s * 3.906 = unos 4.156 s, o sea unos 69 minutos.
Como la estimación de 100.000 era menor a 2 minutos, la ejecuté. Dio 56,9 s, más de lo estimado (porque además del ciclo, includes trabaja con un arreglo de recurrentes cada vez más grande: terminó con 26.661 clientes). Corrigiendo con ese dato real, 1.000.000 daría 56,9 s * 100 = 5.690 s, unos 95 minutos. No ejecuté 1.000.000.

**Costo oculto: recurrentes.includes**
includes también es un ciclo: para saber si el cliente ya está, recorre el arreglo recurrentes desde el principio hasta encontrarlo (o hasta el final si no está). Se ejecuta cada vez que dos ventas son del mismo cliente (por el &&), no solo la primera vez. En el peor caso, si hay muchos clientes recurrentes y uno de ellos se repite muchísimo, cada coincidencia de ese cliente recorre un arreglo recurrentes largo, y el trabajo pasa de n² y se puede acercar a n³. O sea que O(n²) es el piso de la función, no el techo.

**Conclusión para la gerente:**
El reporte se queda pensando porque, para cada venta, el programa revisa una por una todas las ventas que vienen después para ver si ese cliente ya había comprado, y además cada vez que encuentra a un cliente repetido vuelve a revisar su lista de clientes recurrentes. Cuando hay pocas ventas ese trabajo no se nota. Pero si las ventas se duplican, el trabajo no se duplica sino que se multiplica por cuatro, y si se multiplican por diez, el trabajo se multiplica por cien. Con el historial anual (cientos de miles de ventas) pasamos de segundos a muchos minutos, y con un millón de ventas serían más de una hora. No es que el computador sea lento ni que haya un error: la forma de buscar es la que no aguanta cuando los datos crecen, y se puede cambiar por una que revise cada venta una sola vez.


BITACORA Mini reto 7 | Semana 1 | día 2 | 

**Las dos versiones de totalCiudad:**
- totalCiudadCadena(ventas, ciudad): normaliza las ciudades con map, filtra con filter (misma ciudad y cantidad > 0), calcula el valor de cada venta con otro map y suma con reduce.
- totalCiudadUnaPasada(ventas, ciudad): un solo for...of, limpia la ciudad de cada venta, y si coincide y cantidad > 0 va sumando valorVenta(venta) a un acumulador. No crea arreglos.

**Comprobación con 10.000 ventas:**
En verificar.js generé 10.000 ventas y comparé las dos versiones con Medellín, Bogotá (escrita como "  BOGOTÁ "), Cali y Pereira. Las cuatro dieron OK, el mismo valor exacto.

**Recorridos y arreglos nuevos:**

Versión | Recorridos completos | Arreglos nuevos
totalCiudadCadena | 4 (map, filter, map, reduce) | 3 (el del primer map, el del filter y el del segundo map; el reduce devuelve un número)
totalCiudadUnaPasada | 1 | 0

Aclaración: el primer map además crea n objetos nuevos (uno por venta, por el { ...v }). El filter y lo que viene después recorren solo lo que dejó el filter, pero en el peor caso (todas las ventas son de esa ciudad) son los n.

**¿Por qué ambas son O(n) en tiempo si una recorre cuatro veces?**
La cadena hace unas 4n operaciones y la otra n. En Big O se eliminan las constantes (4n se simplifica a n), porque lo que importa es cómo crece el trabajo cuando n crece: si n se multiplica por 10, las dos hacen 10 veces más. La diferencia es una constante: con 10.000 ventas medí 1,264 ms la cadena y 0,492 ms la de una pasada (unas 2,6 veces), pero las dos crecen igual.

**Complejidad espacial de todas las funciones del motor:**

Función | Espacio | Por qué
valorVenta | O(1) | Solo multiplica dos números.
primeraVenta | O(1) | Devuelve la posición 0.
totalVendido | O(1) | Un acumulador.
unidadesVendidas | O(1) | Un acumulador.
ventaMayor | O(1) | Guarda una sola referencia (mayor).
ticketPromedio | O(1) | Dos números (total y ventasValidas).
ventasPorCiudad | O(1) | Un acumulador y la ciudad limpia.
totalVendidoM | O(n) | filter crea un arreglo de hasta n y map otro de hasta n.
unidadesVendidasM | O(n) | Igual: filter y map crean arreglos.
ventasPorCiudadM | O(n) | Igual: filter y map crean arreglos.
totalPorCiudad | O(n) | El filter crea un arreglo de hasta n ventas. El objeto acumulador solo tiene una llave por ciudad, pero el arreglo del filter crece con los datos.
unidadesPorProducto | O(n) | El filter crea un arreglo de hasta n (el diccionario tiene una llave por producto).
topProductosPorValor | O(n) | [...ventas] copia las n ventas y el filter crea otro arreglo. El diccionario y el arreglo del sort son del tamaño de los productos distintos, que es chico.
ventasDelDia | O(n) | El filter devuelve un arreglo que en el peor caso trae las n ventas.
clientesRecurrentes | O(n) | El arreglo recurrentes crece con los clientes repetidos (en el peor caso, n/2).
totalCiudadCadena | O(n) | Crea 3 arreglos y n objetos copiados.
totalCiudadUnaPasada | O(1) | Solo un acumulador.

Las versiones ...Contador son copias de totalVendido, ventaMayor y ventasPorCiudad con un contador extra, así que tienen la misma complejidad espacial O(1).

**Decisión: ¿cuál versión de totalCiudad dejo en el motor?**
Dejo totalCiudadUnaPasada. La cadena se lee muy bien porque cada paso tiene nombre (normalizar, filtrar, valorar, sumar), pero para esta función la de una pasada también es corta y se entiende igual, y la plataforma corre en un servidor con memoria limitada: la cadena crea 3 arreglos y n objetos por cada consulta de ciudad, mientras que la otra usa memoria constante y además es unas 2,6 veces más rápida. totalCiudadCadena queda en analitica.js solo para la comparación.


BITACORA Mini reto 8 | Semana 1 | día 2 |

**Informe de rendimiento v0.2:**
Armé RENDIMIENTO.md en la raíz del repositorio con la tabla de todas las funciones del motor (tiempo, espacio, justificación y medición con 10.000 ventas), la proyección a 1.000.000 de ventas, los riesgos y el plan de optimización. Las mediciones salen de medir.js (MiniRetos 5, 6 y 7).


BITACORA Mini reto 9 | Semana 1 | día 3 | 

**Método de resolución para clientes recurrentes en tiempo lineal:**

1. Entender
   - Entrada: el arreglo ventas, donde cada venta trae el campo cliente (ej. "C01").
   - Salida: un arreglo con los clientes que aparecen en más de una venta, cada uno una sola vez.
   - Restricciones: tiene que responder en menos de 1 segundo con 100.000 ventas. El orden de la salida no importa. Cada aparición en una venta cuenta (también la del id 8 con cantidad 0, igual que la versión original).

2. Ejemplos con casos borde
   - [] devuelve [].
   - Una sola venta de C01 devuelve [] (compró una vez).
   - Todos los clientes distintos devuelve [].
   - C01 cinco veces seguidas devuelve [ C01 ] (aparece una sola vez en la lista, no cinco).
   - Datos del Día 1 devuelve [ C01, C02, C03 ].

3. Fuerza bruta y su complejidad
   La original: para cada venta compara con todas las que vienen después y usa includes para no repetir. Hace n(n-1)/2 comparaciones, O(n²) en tiempo. Medido: 56,9 s con 100.000 ventas (MiniReto 6).

4. Idea de optimización
   El trabajo que se repite es volver a buscar a cada cliente entre todas las ventas siguientes. En vez de buscar hacia adelante, voy leyendo las ventas una sola vez y recuerdo a quién ya vi: si el cliente ya estaba en lo visto, es recurrente. Preguntar si algo ya está en un Set o un Map no recorre nada (en promedio es una consulta directa), así que cada venta cuesta una operación y el total es O(n).

5. Implementar
   - clientesRecurrentesSet(ventas): un Set vistos y otro Set recurrentes. Si vistos.has(cliente) agrego a recurrentes, si no, lo agrego a vistos.
   - comprasPorCliente(ventas): un Map cliente a número de compras (has, get y set). Los recurrentes salen de ese Map, en clientesRecurrentesMap(ventas), que recorre el Map y se queda con los que tienen más de 1 compra. Esta última función la agregué para poder comparar las tres versiones y usarla en el reporte.

6. Probar
   En verificar.js comparé la original, la de Set y la de Map con los datos del Día 1 y con 5.000 ventas generadas. Como el orden cambia (la original los saca por la primera aparición, el Set por la segunda y el Map por la primera), comparé los resultados ordenados. Día 1: los tres dan [ C01, C02, C03 ]. 5.000 ventas: los tres dieron los mismos 1.339 clientes (el número cambia en cada corrida porque los datos son al azar). Todo OK.

**Tiempos medidos (console.time, medir.js):**

n | Original | Set | Map
1.000 | 3,0 ms | 0,28 ms | 0,26 ms
10.000 | 426,3 ms | 3,2 ms | 4,1 ms
100.000 | 56.870 ms (medido en el MiniReto 6) | 20,9 ms | 27,9 ms

En otra corrida, con 100.000 salieron 55 ms (Set) y 18 ms (Map), así que los dos quedan muy por debajo de 1 segundo.

**Crecimiento:** cuando n se multiplica por 10, la original pasa de 3,0 ms a 426 ms (unas 140 veces, cerca de las 100 de un O(n²)) y de ahí a 56,9 s (unas 133 veces). El Set y el Map crecen alrededor de 10 veces (entre 6 y 12 según el tramo: de 0,28 a 3,2 ms el Set y de 3,2 a 20,9 ms en el siguiente): es crecimiento lineal. No salen exactamente 10 porque con tiempos tan chicos pesan el arranque de Node y el ruido.

**Intercambio entre tiempo y memoria:**
Se cambia memoria por tiempo. La original casi no guardaba nada extra (solo el arreglo de recurrentes), pero tenía que volver a buscar todo el tiempo. La nueva guarda un registro de los clientes que ya vio: el Set vistos (o el Map de compras) puede llegar a tener un elemento por cada cliente distinto, que en el peor caso (todos los clientes distintos) son n. O sea que gasta memoria O(n) extra, pero a cambio el tiempo baja de O(n²) a O(n). Con 100.000 ventas el costo es un registro de unas decenas de miles de clientes, que cabe sin problema en memoria.


BITACORA Mini reto 10 | Semana 1 | día 3 | 

**Catálogo:** src/catalogo.js, un arreglo de 8 objetos con producto y precio (los mismos nombres y precios de las ventas, más Filtros de papel x100, Taza de cerámica y Origen Huila 1 kg).

**comboRegalo(catalogo, valor) por fuerza bruta:**
Prueba todos los pares (i, j) con j > i y devuelve el primero cuya suma sea exactamente el valor, o null. Hace n(n-1)/2 sumas: O(n²) en tiempo y O(1) en espacio. Con 10.000 productos y un valor sin solución tardó 103 ms.

**comboRegaloOptimizado(catalogo, valor) con Map:**
Recorro el catálogo una sola vez y guardo en un Map los precios ya vistos (precio a producto). Para cada producto calculo el complemento (valor - precio) y pregunto con has si ya apareció: si sí, devuelvo los dos; si no, guardo este producto y sigo. Si termina el recorrido, devuelvo null. Pregunto antes de guardar para que un producto nunca se combine consigo mismo.

Traza para 87.000:

Vuelta | Producto | Precio | Complemento (87.000 - precio) | ¿Está en el Map? | Map después
1 | Origen Nariño 250 g | 26.000 | 61.000 | No | { 26.000 }
2 | Origen Huila 500 g | 42.000 | 45.000 | No | { 26.000, 42.000 }
3 | Origen Sierra 500 g | 45.000 | 42.000 | Sí (Origen Huila 500 g) | Devuelve [ Origen Huila 500 g, Origen Sierra 500 g ]

Se detuvo en la vuelta 3 de 8.

**Pruebas:**
- 87.000 devuelve Origen Huila 500 g y Origen Sierra 500 g (las dos versiones).
- 61.000 devuelve Origen Nariño 250 g y Taza de cerámica (las dos versiones).
- 50.000 devuelve null (sin combinación posible; la optimizada recorre los 8 productos y no encuentra complemento).
- Catálogo vacío devuelve null.

**Empates:** si hubiera más de una combinación válida, cada versión devuelve la primera que encuentra con su recorrido (la bruta por el orden de los pares y la optimizada por el producto que completa el par primero), así que no necesariamente devuelven la misma pareja. Con los valores de prueba solo hay una combinación posible.

**productoEstrellaPorCiudad(ventas):**
Un solo recorrido con un Map por ciudad: la llave es la ciudad (limpia con trim, toLowerCase y primera letra en mayúscula, igual que totalPorCiudad, para que el id 5 "medellín" no cree otra ciudad) y el valor es otro Map producto a número de apariciones. Después recorro los conteos de cada ciudad y me quedo con el producto que más aparece. Cuenta apariciones en las ventas tal como vienen (incluye el id 8 con cantidad 0; en Cali no cambia el resultado).
- Regla de desempate: gana el producto que apareció primero en las ventas de esa ciudad (el Map guarda el orden de llegada y solo cambio de estrella si otro producto supera estrictamente el máximo).
- Con los datos del Día 1: Medellín: Origen Huila 500 g (2 veces); Bogotá: Origen Nariño 250 g (3 veces); Cali: Prensa francesa (empate a 1 vez entre Prensa francesa, Origen Huila 500 g y Origen Sierra 500 g, gana el primero); Pereira: Origen Huila 500 g.
- Arreglo vacío devuelve {}.

**primerClienteUnico(ventas):**
Dos recorridos y un Map. El primero arma el Map de compras por cliente (con comprasPorCliente). El segundo recorre las ventas en su orden original y devuelve el primer cliente cuyo conteo sea 1. Con los datos del Día 1: C01 (3), C02 (2), C03 (2), C04 (1)... y recorriendo en orden aparecen C01, C02, C03, C01 y C04, así que devuelve C04. Si nadie compró una sola vez, o el arreglo está vacío, devuelve null.

**Clasificación de complejidad:**

Función | Tiempo | Espacio | Por qué
comboRegalo | O(n²) | O(1) | Dos ciclos anidados, n(n-1)/2 sumas.
comboRegaloOptimizado | O(n) | O(n) | Un recorrido; has y set del Map son consultas directas. El Map guarda hasta n precios.
productoEstrellaPorCiudad | O(n) | O(n) | Un recorrido para contar y otro por los conteos, que son a lo sumo n pares ciudad-producto. En el peor caso los Map guardan n entradas.
primerClienteUnico | O(n) | O(n) | Dos recorridos de n (2n se simplifica a n). El Map guarda hasta n clientes.


BITACORA Mini reto 11 | Semana 1 | día 3 | 

**mejorSemanaBruta(dias, k):**
Para cada día de inicio suma desde cero los k días del bloque y se queda con el mayor. Hay n-k+1 bloques y cada uno suma k días, así que es O(n*k) en tiempo (con k = 7 fijo es lineal en la práctica, pero crece con k) y O(1) en espacio.

**mejorSemana(dias, k) con ventana deslizante:**
Calcula la suma de la primera ventana (k sumas) y después, para cada paso, suma el día que entra y resta el que sale. En total k + (n-k) pasos de una suma y una resta: O(n) en tiempo, O(1) en espacio. Devuelve { total, diaInicio }, con el día contado desde 1 (día del mes). Si dos semanas empatan, queda la primera (solo reemplazo si es estrictamente mayor). Si k es mayor que el número de días devuelve null.

**Las tres primeras posiciones de la ventana (septiembre, k = 7, en miles de pesos):**

días:     320 410 280 390 510 620 700 300 290 450 ...
Posición 1:  [320 410 280 390 510 620 700] 300 290 ...   total = 3.230
Posición 2:   320 [410 280 390 510 620 700 300] 290 ...   sale 320, entra 300: 3.230 - 320 + 300 = 3.210
Posición 3:   320 410 [280 390 510 620 700 300 290] 450   sale 410, entra 290: 3.210 - 410 + 290 = 3.090

**Comprobación:**
- Septiembre: las dos versiones dan { total: 3750, diaInicio: 24 }. La mejor semana de septiembre empieza el día 24 y termina el 30 (440, 500, 590, 650, 720, 480, 370) con 3.750 miles, o sea $3.750.000.
- 100.000 días generados al azar (generarDias): las dos versiones dan el mismo resultado.
- k mayor que los días (k = 31 con 30 días): las dos devuelven null.

**Tiempos con 100.000 días, k = 7 (promedio de 20 repeticiones):**
mejorSemanaBruta 1,02 ms y mejorSemana 0,41 ms (unas 2,5 veces más rápida). Con k = 7 la diferencia es pequeña; crece cuando k es más grande, porque la bruta repite k sumas por cada paso y la ventana solo hace una suma y una resta.

**parMasCercano(precios, presupuesto) con dos punteros:**
Ordena una copia de los precios de menor a mayor (sort numérico con (a, b) => a - b, para no modificar el original y porque sort sin función ordena como texto). Pone un puntero en el más barato (izquierda) y otro en el más caro (derecha) y:
- Si la suma se pasa del presupuesto, baja el puntero derecho (ese precio es muy caro incluso con el más barato que queda, no sirve con nadie).
- Si no se pasa, la guarda si es mejor que la anterior y sube el puntero izquierdo (con ese precio de la izquierda ya probé la pareja más grande posible sin pasarme, así que toca probar con uno más caro).
- Termina cuando se cruzan. Si nunca hubo suma válida devuelve null.
Devuelve los dos precios (el producto se identifica con el catálogo).

Traza de los punteros con presupuesto 100.000 (precios ordenados: 18.000, 26.000, 35.000, 42.000, 45.000, 79.000, 95.000, 120.000):

Paso | izquierda | derecha | Suma | ¿Se pasa? | Mejor hasta ahora | Qué se mueve y por qué
1 | 18.000 | 120.000 | 138.000 | Sí | - | Baja derecha: 120.000 se pasa hasta con el más barato.
2 | 18.000 | 95.000 | 113.000 | Sí | - | Baja derecha: 95.000 también se pasa con el más barato.
3 | 18.000 | 79.000 | 97.000 | No | 97.000 | Sube izquierda: 79.000 es la mayor pareja posible de 18.000 sin pasarse.
4 | 26.000 | 79.000 | 105.000 | Sí | 97.000 | Baja derecha: 79.000 se pasa con 26.000 y con cualquier precio mayor.
5 | 26.000 | 45.000 | 71.000 | No | 97.000 | Sube izquierda: 71.000 no mejora y 45.000 es la mayor pareja de 26.000.
6 | 35.000 | 45.000 | 80.000 | No | 97.000 | Sube izquierda: 80.000 no mejora.
7 | 42.000 | 45.000 | 87.000 | No | 97.000 | Sube izquierda: 87.000 no mejora.
8 | 45.000 | 45.000 | - | - | 97.000 | Los punteros se juntan: termina.

Resultado: 18.000 + 79.000 = 97.000 (Filtros de papel x100 y Origen Huila 1 kg).

**Pruebas:**
- 100.000: [ 18.000, 79.000 ] (suma 97.000).
- 140.000: [ 45.000, 95.000 ] (suma exacta 140.000, Origen Sierra 500 g y Prensa francesa).
- 40.000: null, porque la pareja más barata (18.000 + 26.000 = 44.000) ya supera el presupuesto.
En ningún caso la suma supera el presupuesto.

**Clasificación de complejidad:**

Función | Tiempo | Espacio | Por qué
mejorSemanaBruta | O(n*k) | O(1) | n-k+1 bloques y k sumas por bloque.
mejorSemana | O(n) | O(1) | Un recorrido, una suma y una resta por paso.
parMasCercano | O(n log n) | O(n) | El sort cuesta O(n log n) y es lo que domina; los dos punteros recorren el arreglo una sola vez, O(n), y la copia ordenada ocupa O(n).

parMasCercano es O(n log n) por el ordenamiento: sin el sort, los punteros solos serían O(n). Con 10.000 precios tardó 2,2 ms.


BITACORA Mini reto 12 | Semana 1 | día 3 | 

**Integración del reporte final:**
reporte.js ahora usa las versiones optimizadas y suma las secciones 6 a 10: clientes recurrentes (clientesRecurrentesMap), producto estrella por ciudad, combo de regalo sugerido para una tarjeta de $87.000 (comboRegaloOptimizado), cliente para cupón de regreso (primerClienteUnico) y mejor semana de septiembre (mejorSemana). Lee parámetros con process.argv: node src/reporte.js usa los datos del Día 1, node src/reporte.js 100000 genera 100.000 ventas, y con un segundo parámetro v0.1 (node src/reporte.js 100000 v0.1) usa las funciones originales para poder medir la v0.1. Al final imprime el tiempo total del reporte.

**Tiempo total del reporte, v0.1 vs. v1.0 (ms, tres corridas en v1.0 y v0.1 con 10.000, una con 100.000):**

Ventas | Reporte v0.1 | Reporte v1.0 | Mejora
10.000 | 501 a 510 ms | 46 a 47 ms | unas 11 veces
100.000 | 56.241 ms (56,2 s) | 142 a 164 ms | unas 390 veces

Con 100.000 ventas el reporte v1.0 muestra las 10 secciones en menos de 0,2 segundos (el criterio pedía menos de 5). La comparación quedó en RENDIMIENTO.md.

**Verificación desde cero:**
Copié el proyecto a una carpeta nueva, sin nada más, y corrí node src/reporte.js, node src/reporte.js 100000, node src/verificar.js y node src/medir.js. Todo funciona sin instalar nada (no hay dependencias, solo Node.js).

**Resumen de lo que construí en cada MiniReto:**

1. Primer tueste: datos.js con las 12 ventas, explorar.js, el diccionario de datos y los casos borde.
2. Los números del día: las funciones con ciclos en analitica.js (valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio y ventasPorCiudad) con su pseudocódigo y sus trazas.
3. Del ciclo al método: las versiones con filter, map y reduce, las agrupaciones (totalPorCiudad, unidadesPorProducto y topProductosPorValor) y verificar.js para comprobar que dan lo mismo.
4. Analítica v0.1: reporte.js, ventasDelDia, la depuración de los dos errores de la gerente y el README.
5. ¿Cuánto cuesta cada reporte?: generador.js, medir.js y las versiones con contador de pasos, con la clasificación O(1) y O(n).
6. El reporte que se volvió lento: clientesRecurrentes con ciclos anidados, su traza, los tiempos de 1.000 a 16.000 ventas y las estimaciones.
7. Tiempo, memoria y cadenas: totalCiudadCadena contra totalCiudadUnaPasada y la clasificación espacial de todo el motor.
8. Analítica v0.2: RENDIMIENTO.md con la tabla, la proyección, los riesgos y el plan de optimización.
9. Clientes recurrentes en tiempo lineal: las versiones con Set y con Map.
10. Combos de regalo y frecuencias: catalogo.js, comboRegalo, productoEstrellaPorCiudad y primerClienteUnico.
11. La mejor racha y el presupuesto exacto: mejorSemana con ventana deslizante y parMasCercano con dos punteros.
12. Analítica v1.0: el reporte final integrado, la comparación v0.1 vs. v1.0, el README de producto y el cierre de la bitácora.

**Estrategia de resolución que apliqué en cada optimización:**
- MiniReto 7 (cadena a una pasada): juntar varios recorridos en uno solo. En vez de normalizar, filtrar, valorar y sumar en cuatro pasadas con arreglos intermedios, hago todo en un ciclo con un acumulador. Cambia la constante y la memoria (de O(n) a O(1)), no el orden del tiempo.
- MiniReto 9 (clientes recurrentes): tabla de marcas con Set y Map. En lugar de buscar cada cliente entre todas las ventas siguientes (O(n²)), recuerdo a los que ya vi y pregunto por ellos con has. Gasto memoria O(n) para que el tiempo pase a O(n).
- MiniReto 10 (combo de regalo): búsqueda del complemento. En vez de probar todos los pares (O(n²)), guardo los precios ya vistos en un Map y para cada producto pregunto si ya apareció valor - precio. Para el producto estrella y el cliente único: conteo de frecuencias con Map.
- MiniReto 11 (mejor semana y presupuesto): ventana deslizante de tamaño fijo (sumo el día que entra y resto el que sale en vez de volver a sumar los k días) y dos punteros sobre un arreglo ordenado (cada paso descarta una posibilidad por completo). Esta última queda en O(n log n) por el ordenamiento.
