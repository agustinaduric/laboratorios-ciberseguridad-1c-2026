const id = Number(process.argv[2])
const codigo = Number(process.argv[3])

if (isNaN(id) || isNaN(codigo) || !Number.isInteger(id) || !Number.isInteger(codigo)) {
    console.log("Ingrese numeros enteros para el ID y el codigo")
    process.exit(1)
}

let num = Math.abs(id) * 47
let codigovalido = num + 109
num = Math.floor(codigovalido / 28)
codigovalido = num - id

if (codigovalido === codigo) {
    console.log("Codigo valido")
} 
else {
    console.log("Codigo invalido")
}