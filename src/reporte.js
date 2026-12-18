const ventasDia1 = require('./datos')
const catalogo = require('./catalogo')
const ventasDiarias = require('./ventasDiarias')
const { generarVentas } = require('./generador')
const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentes,
    clientesRecurrentesMap,
    comboRegalo,
    comboRegaloOptimizado,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana
} = require('./analitica')

const formatoCOP = (valor) => `$${Math.round(valor).toLocaleString('es-CO')}`


const n = Number(process.argv[2])
const versionOriginal = process.argv[3] === 'v0.1'
const ventas = n > 0 ? generarVentas(n) : ventasDia1
const inicio = performance.now()

console.log('====================================================')
console.log('       REPORTE DE ANALÍTICA - CAFÉ ORIGEN v1.0      ')
console.log('====================================================')
console.log(`Datos: ${n > 0 ? n.toLocaleString('es-CO') + ' ventas generadas' : ventas.length + ' ventas del Día 1'}`)
console.log(`Funciones: ${versionOriginal ? 'originales (v0.1)' : 'optimizadas (v1.0)'}\n`)

const mayor = ventaMayor(ventas)
console.log('1. RESUMEN GENERAL')
console.log(`- Total vendido:       ${formatoCOP(totalVendido(ventas))}`)
console.log(`- Unidades vendidas:   ${unidadesVendidas(ventas)} und.`)
console.log(`- Ticket promedio:     ${formatoCOP(ticketPromedio(ventas))}`)
if (mayor) {
    console.log(`- Venta mayor:         ID #${mayor.id} (${mayor.producto} en ${mayor.ciudad} por ${formatoCOP(valorVenta(mayor))})`)
}

console.log('\n2. VENTAS POR CIUDAD')
const porCiudad = totalPorCiudad(ventas)
const tablaCiudades = Object.entries(porCiudad).map(([ciudad, total]) => ({
    Ciudad: ciudad,
    'Total Vendido': formatoCOP(total)
}))
console.table(tablaCiudades)

console.log('\n3. UNIDADES VENDIDAS POR PRODUCTO')
const porProducto = unidadesPorProducto(ventas)
const tablaProductos = Object.entries(porProducto).map(([producto, unidades]) => ({
    Producto: producto,
    Unidades: unidades
}))
console.table(tablaProductos)

console.log('\n4. TOP 3 PRODUCTOS QUE MÁS DINERO GENERARON')
const top3 = topProductosPorValor(ventas, 3).map((item, index) => ({
    Puesto: `#${index + 1}`,
    Producto: item.producto,
    'Ingreso Total': formatoCOP(item.total)
}))
console.table(top3)


console.log('\n5. RESUMEN DIARIO (CASO CON VENTAS VS DÍA SIN VENTAS)')
const fechasPrueba = ['2026-09-01', '2026-12-25']

for (const fecha of fechasPrueba) {
    const delDia = ventasDelDia(ventas, fecha)
    console.log(`\nFecha consultada: ${fecha} (${delDia.length} registros)`)
    console.log(`  * Total del día:     ${formatoCOP(totalVendido(delDia))}`)
    console.log(`  * Ticket promedio:   ${formatoCOP(ticketPromedio(delDia))}`)
}

console.log('\n6. CLIENTES RECURRENTES')
const recurrentes = versionOriginal ? clientesRecurrentes(ventas) : clientesRecurrentesMap(ventas)
console.log(`- Clientes que compraron más de una vez: ${recurrentes.length.toLocaleString('es-CO')}`)
console.log(`- Primeros: ${recurrentes.slice(0, 5).join(', ')}`)

console.log('\n7. PRODUCTO ESTRELLA POR CIUDAD')
const estrellas = productoEstrellaPorCiudad(ventas)
console.table(Object.entries(estrellas).map(([ciudad, producto]) => ({
    Ciudad: ciudad,
    'Producto estrella': producto
})))

const valorTarjeta = 87000
console.log(`\n8. COMBO DE REGALO SUGERIDO (TARJETA DE ${formatoCOP(valorTarjeta)})`)
const combo = versionOriginal ? comboRegalo(catalogo, valorTarjeta) : comboRegaloOptimizado(catalogo, valorTarjeta)
if (combo) {
    console.log(`- ${combo[0].producto} + ${combo[1].producto}`)
} else {
    console.log('- No hay dos productos que sumen exactamente ese valor')
}

console.log('\n9. CLIENTE PARA CUPÓN DE REGRESO')
const clienteCupon = primerClienteUnico(ventas)
if (clienteCupon) {
    console.log(`- Primer cliente que compró una sola vez: ${clienteCupon}`)
} else {
    console.log('- No hay clientes que hayan comprado una sola vez')
}

console.log('\n10. MEJOR SEMANA DE SEPTIEMBRE')
const semana = versionOriginal ? mejorSemanaBruta(ventasDiarias, 7) : mejorSemana(ventasDiarias, 7)
if (semana) {
    console.log(`- Inicia el día ${semana.diaInicio} y vendió ${formatoCOP(semana.total * 1000)}`)
} else {
    console.log('- No hay suficientes días para armar una semana')
}

console.log('\n====================================================')
console.log(`Tiempo total del reporte: ${(performance.now() - inicio).toFixed(1)} ms`)
