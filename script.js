var txtNombre = document.getElementById("txt-nombre");
var txtDomicilio = document.getElementById("txt-domicilio");
var btnAceptar = document.getElementById("btn-aceptar");

var modalErrorEl = document.getElementById("modalError");
var modalError = new bootstrap.Modal(modalErrorEl);
var modalErrorBody = document.getElementById("modalErrorBody");

btnAceptar.addEventListener('click', validarContenido);

function validarContenido() {

    var textoNombre = txtNombre.value;
    var textoDomicilio = txtDomicilio.value;

    if (textoNombre.length === 0) {/*se muestra el modal con el mensaje correspondiente*/
        modalErrorBody.textContent = "El campo Nombre no debe estar vacío.";
        modalError.show();
    }
    else if (textoDomicilio.length === 0) {
        //campo Domicilio vacío
        modalErrorBody.textContent = "El campo Domicilio no debe estar vacío.";
        modalError.show();
    }
    else {
        console.log("Campos correctos!");
    }
}

function suma(a, b) { return a + b; }
function resta(a, b) { return a - b; }
function operacion(a, b, miFuncion) { return miFuncion(a, b); }
