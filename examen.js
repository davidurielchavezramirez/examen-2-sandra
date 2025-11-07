function validarFormulario() {
    const nombre = document.getElementById('nombre').value;
    const apellidos = document.getElementById('apellidos').value;   
    const telefono = document.getElementById('telefono').value;
    const password = document.getElementById('password').value;
    const fechaNacimiento = document.getElementById('fecha de nacimiento').value;
    const clausula = document.getElementById('clausula').checked;
    const telefonoRegex = /^\d{10}$/;
    let errores = [];

    if (nombre.trim() === '') {
        errores.push('El nombre es obligatorio.');
    }
    if (apellidos.trim() === '') {
        errores.push('Los apellidos son obligatorios.');
    }

if (!telefonoRegex.test(telefono)) {
    errores.push('El teléfono debe contener solo números (10 dígitos).');

    }
    if (password.length < 8) {
        errores.push('La contraseña debe tener al menos 8 caracteres.');
    }   
    if (fechaNacimiento === '') {
        errores.push('La fecha de nacimiento es obligatoria.');
    }           
    if (!clausula) {
        errores.push('Debe aceptar los términos de protección de datos.');
    }       
    if (errores.length > 0) {
        alert(errores.join('\n'));
        return false;
    }
    alert('Cuenta creada');
    return true;
}   

function calcularprecio() {
    const precioInput = document.getElementById('precio');
    const ivaSelect = document.getElementById('iva');
    const resultadoInput = document.getElementById('resultado');    
    const precio = parseFloat(precioInput.value);
    const iva = parseFloat(ivaSelect.value);    
    if (isNaN(precio)) {
        alert('da un precio válido.');
        return;
    }    
    const total = precio + (precio * iva / 100);
    resultadoInput.value = total.toFixed(2);
}
document.getElementById('calcularBtn').addEventListener('click', calcularprecio);



