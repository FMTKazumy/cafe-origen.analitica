const { generarVentas, generarDias } = require('./generador')
const {
    totalVendidoContador,
    ventaMayorContador,
    totalPorCiudadContador,
    primeraVenta,
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    comboRegalo,
    comboRegaloOptimizado,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
} = require('./analitica')

const tamanos = [100, 1000, 10000, 100000]
const resultados = []

for (const n of tamanos) {
    const ventas = generarVentas(n)

    const cTotal = { pasos: 0 }
    totalVendidoContador(ventas, cTotal)

    const cMayor = { pasos: 0 }
    ventaMayorContador(ventas, cMayor)

    const cCiudad = { pasos: 0 }
    totalPorCiudadContador(ventas, 'Medellín', cCiudad)

    const cPrimera = { pasos: 0 }
    primeraVenta(ventas, cPrimera)

    resultados.push({
        n: n,
        totalVendido: cTotal.pasos,
        ventaMayor: cMayor.pasos,
        totalPorCiudad: cCiudad.pasos,
        primeraVenta: cPrimera.pasos
    })
}

console.table(resultados)

console.log('\nTIEMPO DE clientesRecurrentes')
for (const n of [1000, 2000, 4000, 8000, 16000]) {
    const ventas = generarVentas(n)
    console.time('n = ' + n)
    clientesRecurrentes(ventas)
    console.timeEnd('n = ' + n)
}

console.log('\nTIEMPO PROMEDIO DE CADA FUNCIÓN CON 10.000 VENTAS (ms)')
const ventas10000 = generarVentas(10000)
const tiempoMs = (funcion) => {
    const repeticiones = 20
    const inicio = performance.now()
    for (let r = 0; r < repeticiones; r++) {
        funcion()
    }
    return Number(((performance.now() - inicio) / repeticiones).toFixed(3))
}
console.table([
    { funcion: 'valorVenta', ms: tiempoMs(() => valorVenta(ventas10000[0])) },
    { funcion: 'primeraVenta', ms: tiempoMs(() => primeraVenta(ventas10000, { pasos: 0 })) },
    { funcion: 'totalVendido', ms: tiempoMs(() => totalVendido(ventas10000)) },
    { funcion: 'unidadesVendidas', ms: tiempoMs(() => unidadesVendidas(ventas10000)) },
    { funcion: 'ventaMayor', ms: tiempoMs(() => ventaMayor(ventas10000)) },
    { funcion: 'ticketPromedio', ms: tiempoMs(() => ticketPromedio(ventas10000)) },
    { funcion: 'ventasPorCiudad', ms: tiempoMs(() => ventasPorCiudad(ventas10000, 'Medellín')) },
    { funcion: 'totalVendidoM', ms: tiempoMs(() => totalVendidoM(ventas10000)) },
    { funcion: 'unidadesVendidasM', ms: tiempoMs(() => unidadesVendidasM(ventas10000)) },
    { funcion: 'ventasPorCiudadM', ms: tiempoMs(() => ventasPorCiudadM(ventas10000, 'Medellín')) },
    { funcion: 'totalPorCiudad', ms: tiempoMs(() => totalPorCiudad(ventas10000)) },
    { funcion: 'unidadesPorProducto', ms: tiempoMs(() => unidadesPorProducto(ventas10000)) },
    { funcion: 'topProductosPorValor', ms: tiempoMs(() => topProductosPorValor(ventas10000, 3)) },
    { funcion: 'ventasDelDia', ms: tiempoMs(() => ventasDelDia(ventas10000, '2026-09-01')) },
    { funcion: 'clientesRecurrentes', ms: tiempoMs(() => clientesRecurrentes(ventas10000)) },
    { funcion: 'totalCiudadCadena', ms: tiempoMs(() => totalCiudadCadena(ventas10000, 'Medellín')) },
    { funcion: 'totalCiudadUnaPasada', ms: tiempoMs(() => totalCiudadUnaPasada(ventas10000, 'Medellín')) }
])

console.log('\nTIEMPO DE clientesRecurrentes: ORIGINAL VS SET VS MAP')
for (const n of [1000, 10000, 100000]) {
    const ventas = generarVentas(n)
    if (n <= 10000) {
        console.time('original n = ' + n)
        clientesRecurrentes(ventas)
        console.timeEnd('original n = ' + n)
    }
    console.time('Set      n = ' + n)
    clientesRecurrentesSet(ventas)
    console.timeEnd('Set      n = ' + n)
    console.time('Map      n = ' + n)
    clientesRecurrentesMap(ventas)
    console.timeEnd('Map      n = ' + n)
}

console.log('\nTIEMPO DE mejorSemanaBruta VS mejorSemana CON 100.000 DÍAS (k = 7, ms)')
const dias100000 = generarDias(100000)
console.table([
    { funcion: 'mejorSemanaBruta', ms: tiempoMs(() => mejorSemanaBruta(dias100000, 7)) },
    { funcion: 'mejorSemana', ms: tiempoMs(() => mejorSemana(dias100000, 7)) }
])

console.log('\nTIEMPO PROMEDIO DE LAS FUNCIONES NUEVAS CON 10.000 DATOS (ms)')
const productos10000 = Array.from({ length: 10000 }, (_, i) => ({
    producto: 'P' + i,
    precio: Math.floor(Math.random() * 200000) + 1000
}))
const precios10000 = productos10000.map(p => p.precio)
const dias10000 = generarDias(10000)
console.table([
    { funcion: 'clientesRecurrentesSet', ms: tiempoMs(() => clientesRecurrentesSet(ventas10000)) },
    { funcion: 'clientesRecurrentesMap', ms: tiempoMs(() => clientesRecurrentesMap(ventas10000)) },
    { funcion: 'comboRegalo (sin solución)', ms: tiempoMs(() => comboRegalo(productos10000, 1)) },
    { funcion: 'comboRegaloOptimizado (sin solución)', ms: tiempoMs(() => comboRegaloOptimizado(productos10000, 1)) },
    { funcion: 'productoEstrellaPorCiudad', ms: tiempoMs(() => productoEstrellaPorCiudad(ventas10000)) },
    { funcion: 'primerClienteUnico', ms: tiempoMs(() => primerClienteUnico(ventas10000)) },
    { funcion: 'mejorSemanaBruta', ms: tiempoMs(() => mejorSemanaBruta(dias10000, 7)) },
    { funcion: 'mejorSemana', ms: tiempoMs(() => mejorSemana(dias10000, 7)) },
    { funcion: 'parMasCercano', ms: tiempoMs(() => parMasCercano(precios10000, 100000)) }
])
