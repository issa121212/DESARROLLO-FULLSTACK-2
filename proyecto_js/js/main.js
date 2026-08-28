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
    
    let res;
    switch (valorSelector) {
        case "suma":
            res = valorPrimerNumero + valorSegundoNumero;
            break;
        case "resta":
            res = valorPrimerNumero - valorSegundoNumero;
            break;
        case "multiplicacion":
            res = valorPrimerNumero * valorSegundoNumero;
            break;
        case "division":
            res = valorPrimerNumero / valorSegundoNumero;
            break;
        default:
            res = 0;
    }
    
    console.log(res, valorSelector);
    resultado.innerHTML = res;
});
