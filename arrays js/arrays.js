// Ejercicio 1: Calculadora de Propinas
function calcularPropina(total, porcentaje) {
  let propina = total * (porcentaje / 100);
  return total + propina;
}
console.log("Ejercicio 1:", calcularPropina(100, 10)); // 110

// Ejercicio 2: Validar Contraseña
function validarContraseña(contraseña) {
  let tieneLongitud = contraseña.length >= 8;
  let tieneNumero = /\d/.test(contraseña);
  let tieneMayuscula = /[A-Z]/.test(contraseña);
  return tieneLongitud && tieneNumero && tieneMayuscula;
}
console.log("Ejercicio 2:", validarContraseña("Clave123")); // true

// Ejercicio 3: Buscar Producto en Inventario
const inventario = [
  { nombre: "Camisa", precio: 20 },
  { nombre: "Zapatos", precio: 50 }
];

function buscarProducto(nombre, inventario) {
  let producto = inventario.find(item => item.nombre === nombre);
  return producto || null;
}
console.log("Ejercicio 3:", buscarProducto("Zapatos", inventario)); // { nombre: 'Zapatos', precio: 50 }

// Ejercicio 4: Calcular Promedio de Notas
function calcularPromedio(notas) {
  let suma = notas.reduce((acc, nota) => acc + nota, 0);
  return (suma / notas.length).toFixed(2);
}
console.log("Ejercicio 4:", calcularPromedio([4.5, 3.8, 5.0, 4.2])); // 4.38

// Ejercicio 5: Filtrar Usuarios por Edad
function filtrarUsuarios(usuarios, edadMinima) {
  return usuarios.filter(u => u.edad >= edadMinima);
}
const usuarios = [
  { nombre: "Ana", edad: 25 },
  { nombre: "Luis", edad: 17 },
  { nombre: "Carlos", edad: 30 }
];
console.log("Ejercicio 5:", filtrarUsuarios(usuarios, 18)); 
// [{ nombre: "Ana", edad: 25 }, { nombre: "Carlos", edad: 30 }]


// Ejercicio 6: Contador de Palabras
function contarPalabras(texto) {
  return texto.trim().split(/\s+/).length;
}
console.log("Ejercicio 6:", contarPalabras("Hola mundo desde JavaScript")); // 4

// Ejercicio 7: Simulador de Cajero Automático
function retirarDinero(saldo, monto) {
  if (monto > saldo) {
    return "Fondos insuficientes";
  } else {
    return `Retiro exitoso. Nuevo saldo: ${saldo - monto}`;
  }
}
console.log("Ejercicio 7:", retirarDinero(500, 200)); // Nuevo saldo: 300

// Ejercicio 8: Cambio de Moneda
const tasaUSD = 0.00025; // 1 COP = 0.00025 USD
const tasaEUR = 0.00023; // 1 COP = 0.00023 EUR

function convertirMoneda(monto, monedaDestino) {
  if (monedaDestino === "USD") {
    return (monto * tasaUSD).toFixed(2) + " USD";
  } else if (monedaDestino === "EUR") {
    return (monto * tasaEUR).toFixed(2) + " EUR";
  } else {
    return "Moneda no soportada";
  }
}
console.log("Ejercicio 8:", convertirMoneda(100000, "USD")); // Ej: 25.00 USD