console.log("¡Hola desde main.js!");

const miBoton = document.getElementById("miBoton");
const primerNumero = document.getElementById("primerNumero")
const segundoNumero = document.getElementById("segundoNumero")
const miSelector = document.getElementById("miSelector")
const resultado = document.getElementById("resultado")

console.log(miBoton, primerNumero, segundoNumero, miSelector);

miBoton.addEventListener("click", function(){
    const valorSelector = miSelector.value;
    const valorPrimerNumero = Number(primerNumero.value);
    const valorSegundoNumero = Number(segundoNumero.value);
    console.log(valorPrimerNumero + valorSegundoNumero, valorSelector);
    resultado.innerHTML = valorPrimerNumero + valorSegundoNumero;
});
