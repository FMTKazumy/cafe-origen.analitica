const ventas = require('./datos')
const { generarVentas, generarDias } = require('./generador')
const catalogo = require('./catalogo')
const ventasDiarias = require('./ventasDiarias')
const {
    valorVenta,
    ticketPromedio,
    ventasDelDia,
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    comprasPorCliente,
    comboRegalo,
    comboRegaloOptimizado,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventasPorCiudad,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
} = require('./analitica')

const verificar = (a, b) => (a === b ? 'OK' : 'DIFERENTE')

console.log('--- VERIFICACIÓN CICLO VS MÉTODOS ---')
console.log('totalVendido:', verificar(totalVendido(ventas), totalVendidoM(ventas)))
console.log('unidadesVendidas:', verificar(unidadesVendidas(ventas), unidadesVendidasM(ventas)))
console.log('ventasPorCiudad (Medellín):', verificar(ventasPorCiudad(ventas, 'medellín'), ventasPorCiudadM(ventas, '  MEDELLÍN ')))
console.log('ventasPorCiudad (Bogotá):', verificar(ventasPorCiudad(ventas, 'Bogotá'), ventasPorCiudadM(ventas, 'bogotá')))

console.log('\n--- AGRUPACIONES Y TOP ---')
console.log('Total por ciudad:', totalPorCiudad(ventas))
console.log('Unidades por producto:', unidadesPorProducto(ventas))
console.log('Top 3 productos por valor:', topProductosPorValor(ventas, 3))

console.log('\n--- REPRODUCCIÓN DE ERRORES REPORTADOS ---')
const ventasSucias = [
    { id: 101, ciudad: 'Bogotá', cantidad: 1, precio: 26000 },
    { id: 102, ciudad: 'Bogotá ', cantidad: 2, precio: 26000 },
    { id: 103, ciudad: 'medellín', cantidad: 1, precio: 42000 },
    { id: 104, ciudad: 'Medellín', cantidad: 1, precio: 42000 }
]
const sinNormalizar = ventasSucias.reduce((acum, v) => {
    acum[v.ciudad] = (acum[v.ciudad] || 0) + valorVenta(v)
    return acum
}, {})
console.log('Error 1 - agrupando sin normalizar:', Object.keys(sinNormalizar))
console.log('Error 1 - totalPorCiudad:', Object.keys(totalPorCiudad(ventasSucias)))

const ticketSinGuarda = (lista) => {
    let total = 0
    let ventasValidas = 0
    for (const venta of lista) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta)
            ventasValidas++
        }
    }
    return total / ventasValidas
}
console.log('Error 2 - ticket sin guarda (día sin ventas):', ticketSinGuarda(ventasDelDia(ventas, '2026-12-25')))
console.log('Error 2 - ticketPromedio (día sin ventas):', ticketPromedio(ventasDelDia(ventas, '2026-12-25')))

console.log('\n--- CLIENTES RECURRENTES (12 DATOS DEL DÍA 1) ---')
console.log('clientesRecurrentes:', clientesRecurrentes(ventas))

console.log('\n--- TOTAL CIUDAD: CADENA VS UNA PASADA (10.000 VENTAS) ---')
const ventas10000 = generarVentas(10000)
console.log('Medellín:', verificar(totalCiudadCadena(ventas10000, 'Medellín'), totalCiudadUnaPasada(ventas10000, 'Medellín')))
console.log('Bogotá:', verificar(totalCiudadCadena(ventas10000, '  BOGOTÁ '), totalCiudadUnaPasada(ventas10000, '  BOGOTÁ ')))
console.log('Cali:', verificar(totalCiudadCadena(ventas10000, 'Cali'), totalCiudadUnaPasada(ventas10000, 'Cali')))
console.log('Pereira:', verificar(totalCiudadCadena(ventas10000, 'Pereira'), totalCiudadUnaPasada(ventas10000, 'Pereira')))

console.log('\n--- CLIENTES RECURRENTES: ORIGINAL VS SET VS MAP ---')
const mismosClientes = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort())
const ventas5000 = generarVentas(5000)
for (const [nombre, datos] of [['Datos del Día 1', ventas], ['5.000 ventas generadas', ventas5000]]) {
    const original = clientesRecurrentes(datos)
    const conSet = clientesRecurrentesSet(datos)
    const conMap = clientesRecurrentesMap(datos)
    console.log(nombre + ' (' + original.length + ' recurrentes):')
    console.log('  original vs Set:', mismosClientes(original, conSet) ? 'OK' : 'DIFERENTE')
    console.log('  original vs Map:', mismosClientes(original, conMap) ? 'OK' : 'DIFERENTE')
}
console.log('comprasPorCliente (Día 1):', comprasPorCliente(ventas))

console.log('\n--- COMBO DE REGALO ---')
const nombres = (combo) => (combo ? combo.map(p => p.producto) : null)
for (const valor of [87000, 61000, 50000]) {
    console.log(valor + ' fuerza bruta:', nombres(comboRegalo(catalogo, valor)))
    console.log(valor + ' optimizada:  ', nombres(comboRegaloOptimizado(catalogo, valor)))
}
console.log('catálogo vacío:', comboRegalo([], 87000), comboRegaloOptimizado([], 87000))

console.log('\n--- PRODUCTO ESTRELLA POR CIUDAD, CLIENTE ÚNICO ---')
console.log('productoEstrellaPorCiudad (Día 1):', productoEstrellaPorCiudad(ventas))
console.log('productoEstrellaPorCiudad ([]):', productoEstrellaPorCiudad([]))
console.log('primerClienteUnico (Día 1):', primerClienteUnico(ventas))
console.log('primerClienteUnico ([]):', primerClienteUnico([]))

console.log('\n--- MEJOR SEMANA: FUERZA BRUTA VS VENTANA DESLIZANTE ---')
const mismaSemana = (a, b) => (JSON.stringify(a) === JSON.stringify(b) ? 'OK' : 'DIFERENTE')
console.log('Septiembre bruta:', mejorSemanaBruta(ventasDiarias, 7))
console.log('Septiembre ventana:', mejorSemana(ventasDiarias, 7))
console.log('Septiembre:', mismaSemana(mejorSemanaBruta(ventasDiarias, 7), mejorSemana(ventasDiarias, 7)))
const dias100000 = generarDias(100000)
console.log('100.000 días:', mismaSemana(mejorSemanaBruta(dias100000, 7), mejorSemana(dias100000, 7)))
console.log('k mayor que los días:', mejorSemanaBruta(ventasDiarias, 31), mejorSemana(ventasDiarias, 31))

console.log('\n--- PAR MÁS CERCANO AL PRESUPUESTO ---')
const precios = catalogo.map(p => p.precio)
for (const presupuesto of [100000, 140000, 40000]) {
    console.log(presupuesto + ':', parMasCercano(precios, presupuesto))
}
console.log('precios originales sin cambiar:', precios)
