let pantallaActual = "0";
let primerNumero = null;
let operacionElegida = null;

const pantalla = document.getElementById("pantalla");

function agregarNumero(numero) {
  if (pantallaActual === "0") {
    pantallaActual = numero;
  } else {
    pantallaActual = pantallaActual + numero;
  }
  pantalla.textContent = pantallaActual;
}

function elegirOperacion(operacion) {
  primerNumero = parseFloat(pantallaActual);
  operacionElegida = operacion;
  pantallaActual = "0";
}

function calcularResultado() {
  let segundoNumero = parseFloat(pantallaActual);
  let resultado;

  if (operacionElegida === "+") {
    resultado = primerNumero + segundoNumero;
  } else if (operacionElegida === "-") {
    resultado = primerNumero - segundoNumero;
  } else if (operacionElegida === "*") {
    resultado = primerNumero * segundoNumero;
  } else if (operacionElegida === "/") {
    resultado = primerNumero / segundoNumero;
  }

  pantallaActual = resultado.toString();
  pantalla.textContent = pantallaActual;
}

function limpiar() {
  pantallaActual = "0";
  primerNumero = null;
  operacionElegida = null;
  pantalla.textContent = pantallaActual;
}