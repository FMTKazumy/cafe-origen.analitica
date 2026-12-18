function valorVenta(venta) {
    return venta.cantidad * venta.precio
}

function totalVendido(ventas) {
    let total = 0
    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta)
        }
    }
    return total
}
function unidadesVendidas(ventas) {
    let total = 0
    for (const venta of ventas) {
        if (venta.cantidad > 0)
            total += venta.cantidad
    }
    return total
}

function ventaMayor(ventas) {
    if (ventas.length === 0) {
        return null
    }
    let mayor = ventas[0]
    for (const venta of ventas) {
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta
        }
    }
    return mayor
}

function ticketPromedio(ventas) {
    let total = 0
    let ventasValidas = 0
    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta)
            ventasValidas++
        }

    }
    if (ventasValidas === 0) {
        return 0
    }
    return total / ventasValidas
}

function ventasPorCiudad(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase()
    let total = 0
    for (const venta of ventas) {
        const ciudadVenta = venta.ciudad.trim().toLowerCase()
        if (ciudadVenta === ciudadBuscada && venta.cantidad > 0) {
            total += valorVenta(venta)
        }
    }
    return total
}



function totalVendidoM(ventas) {
    return ventas
        .filter(v => v.cantidad > 0)
        .map(v => valorVenta(v))
        .reduce((total, val) => total + val, 0)
}

function unidadesVendidasM(ventas) {
    return ventas
        .filter(v => v.cantidad > 0)
        .map(v => v.cantidad)
        .reduce((total, cant) => total + cant, 0)
}

function ventasPorCiudadM(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase()
    return ventas
        .filter(v => v.ciudad.trim().toLowerCase() === ciudadBuscada && v.cantidad > 0)
        .map(v => valorVenta(v))
        .reduce((total, val) => total + val, 0)
}

function totalPorCiudad(ventas) {
    return ventas
        .filter(v => v.cantidad > 0)
        .reduce((acum, v) => {
            const limpia = v.ciudad.trim().toLowerCase()

            const nombreCiudad = limpia.charAt(0).toUpperCase() + limpia.slice(1)
            acum[nombreCiudad] = (acum[nombreCiudad] || 0) + valorVenta(v)
            return acum
        }, {})
}

function unidadesPorProducto(ventas) {
    return ventas
        .filter(v => v.cantidad > 0)
        .reduce((acum, v) => {
            acum[v.producto] = (acum[v.producto] || 0) + v.cantidad
            return acum
        }, {})
}

function topProductosPorValor(ventas, k) {

    const totales = [...ventas]
        .filter(v => v.cantidad > 0)
        .reduce((acum, v) => {
            acum[v.producto] = (acum[v.producto] || 0) + valorVenta(v)
            return acum
        }, {})


    return Object.entries(totales)
        .map(([producto, total]) => ({ producto, total }))
        .sort((a, b) => b.total - a.total)
        .slice(0, k)
}


function totalVendidoContador(ventas, contador) {
    let total = 0
    for (const venta of ventas) {
        contador.pasos++
        if (venta.cantidad > 0) {
            total += valorVenta(venta)
        }
    }
    return total
}

function ventaMayorContador(ventas, contador) {
    let mayor = ventas[0]
    for (const venta of ventas) {
        contador.pasos++
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta
        }
    }
    return mayor
}
function totalPorCiudadContador(ventas, ciudad, contador) {
    const ciudadBuscada = ciudad.trim().toLowerCase()
    let total = 0
    for (const venta of ventas) {
        contador.pasos++
        const ciudadVenta = venta.ciudad.trim().toLowerCase()
        if (ciudadVenta === ciudadBuscada && venta.cantidad > 0) {
            total += valorVenta(venta)
        }
    }
    return total
}
function primeraVenta(ventas, contador) {
    if (ventas.length === 0) {
        return null
    }
    contador.pasos++
    return ventas[0]
}

function ventasDelDia(ventas, fecha) {
    return ventas.filter(v => v.fecha === fecha)
}

function clientesRecurrentes(ventas) {
    const recurrentes = []
    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
                recurrentes.push(ventas[i].cliente)
            }
        }
    }
    return recurrentes
}

function totalCiudadCadena(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase()
    return ventas
        .map(v => ({ ...v, ciudad: v.ciudad.trim().toLowerCase() }))
        .filter(v => v.ciudad === ciudadBuscada && v.cantidad > 0)
        .map(v => valorVenta(v))
        .reduce((total, val) => total + val, 0)
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase()
    let total = 0
    for (const venta of ventas) {
        if (venta.ciudad.trim().toLowerCase() === ciudadBuscada && venta.cantidad > 0) {
            total += valorVenta(venta)
        }
    }
    return total
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set()
    const recurrentes = new Set()
    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente)
        } else {
            vistos.add(venta.cliente)
        }
    }
    return [...recurrentes]
}

function comprasPorCliente(ventas) {
    const compras = new Map()
    for (const venta of ventas) {
        if (compras.has(venta.cliente)) {
            compras.set(venta.cliente, compras.get(venta.cliente) + 1)
        } else {
            compras.set(venta.cliente, 1)
        }
    }
    return compras
}

function clientesRecurrentesMap(ventas) {
    const recurrentes = []
    for (const [cliente, compras] of comprasPorCliente(ventas)) {
        if (compras > 1) {
            recurrentes.push(cliente)
        }
    }
    return recurrentes
}

function comboRegalo(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]]
            }
        }
    }
    return null
}

function comboRegaloOptimizado(catalogo, valor) {
    const vistos = new Map()
    for (const producto of catalogo) {
        const complemento = valor - producto.precio
        if (vistos.has(complemento)) {
            return [vistos.get(complemento), producto]
        }
        vistos.set(producto.precio, producto)
    }
    return null
}

function productoEstrellaPorCiudad(ventas) {
    const conteos = new Map()
    for (const venta of ventas) {
        const limpia = venta.ciudad.trim().toLowerCase()
        const ciudad = limpia.charAt(0).toUpperCase() + limpia.slice(1)
        if (!conteos.has(ciudad)) {
            conteos.set(ciudad, new Map())
        }
        const productos = conteos.get(ciudad)
        productos.set(venta.producto, (productos.get(venta.producto) || 0) + 1)
    }
    const estrellas = {}
    for (const [ciudad, productos] of conteos) {
        let estrella = null
        let maximo = 0
        for (const [producto, veces] of productos) {
            if (veces > maximo) {
                estrella = producto
                maximo = veces
            }
        }
        estrellas[ciudad] = estrella
    }
    return estrellas
}

function primerClienteUnico(ventas) {
    const compras = comprasPorCliente(ventas)
    for (const venta of ventas) {
        if (compras.get(venta.cliente) === 1) {
            return venta.cliente
        }
    }
    return null
}

function mejorSemanaBruta(dias, k) {
    if (k > dias.length) {
        return null
    }
    let mejor = null
    for (let i = 0; i + k <= dias.length; i++) {
        let suma = 0
        for (let j = i; j < i + k; j++) {
            suma += dias[j]
        }
        if (mejor === null || suma > mejor.total) {
            mejor = { total: suma, diaInicio: i + 1 }
        }
    }
    return mejor
}

function mejorSemana(dias, k) {
    if (k > dias.length) {
        return null
    }
    let suma = 0
    for (let i = 0; i < k; i++) {
        suma += dias[i]
    }
    let mejor = { total: suma, diaInicio: 1 }
    for (let i = k; i < dias.length; i++) {
        suma += dias[i] - dias[i - k]
        if (suma > mejor.total) {
            mejor = { total: suma, diaInicio: i - k + 2 }
        }
    }
    return mejor
}

function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => a - b)
    let izquierda = 0
    let derecha = ordenados.length - 1
    let mejor = null
    let mejorSuma = 0
    while (izquierda < derecha) {
        const suma = ordenados[izquierda] + ordenados[derecha]
        if (suma > presupuesto) {
            derecha--
        } else {
            if (mejor === null || suma > mejorSuma) {
                mejor = [ordenados[izquierda], ordenados[derecha]]
                mejorSuma = suma
            }
            izquierda++
        }
    }
    return mejor
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoContador,
    ventaMayorContador,
    totalPorCiudadContador,
    primeraVenta,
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
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegalo,
    comboRegaloOptimizado,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
}

