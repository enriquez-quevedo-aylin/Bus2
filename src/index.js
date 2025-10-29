import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../public/css/main.css';
import SweetAlert2 from 'sweetalert2';

const bloqueTexto = document.getElementById('bloque-texto');
const inputPalabra = document.getElementById('in_palabra');
const inputRemplazar = document.getElementById('in_remplazar'); 
const botonBuscar = document.getElementById('btn_buscar');
const botonRemplazar = document.getElementById('btn_remplazar'); 
const resultado = document.getElementById('resultado');
const botonLimpiar = document.getElementById('btn_limpiar');
const contadorCoincidencias = document.getElementById('contador-coincidencias');

botonBuscar.addEventListener('click', () => {
    const frase = bloqueTexto.value;
    const palabra = inputPalabra.value;

    if (frase === '' || palabra === '') {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error',
            text: 'Por favor, ingresa un frase y una palabra para buscar.',
        });
        return;
    }

    const regex = new RegExp(`(${palabra})`, 'gi');
    
    const matches = frase.match(new RegExp(palabra, 'gi'));
    const numeroCoincidencias = matches ? matches.length : 0;
    contadorCoincidencias.textContent = numeroCoincidencias;

    const fraseRemarcada = frase.replace(regex, '<mark>$1</mark>');
    resultado.innerHTML = fraseRemarcada;
});

botonRemplazar.addEventListener('click', () => {
    const frase = bloqueTexto.value;
    const palabraBuscar = inputPalabra.value;
    const palabraRemplazo = inputRemplazar.value;

    if (frase === '' || palabraBuscar === '' || palabraRemplazo === '') {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error',
            text: 'Ingresa el texto, la palabra a buscar y la palabra de remplazo.',
        });
        return;
    }

    const regex = new RegExp(palabraBuscar, 'gi');

    const matches = frase.match(regex);
    const numeroCoincidencias = matches ? matches.length : 0;
    contadorCoincidencias.textContent = numeroCoincidencias;

    const fraseRemplazada = frase.replace(regex, `<mark style="background-color: #a0f0a0;">${palabraRemplazo}</mark>`);
    
    resultado.innerHTML = fraseRemplazada;
});


const limpiarResultado = () => {
    resultado.innerHTML = '<p class="text-muted" style="color: #adb5bd !important;">Aquí aparecerá el texto con la palabra resaltada.</p>';
    contadorCoincidencias.textContent = '0';
};

inputPalabra.addEventListener('input', limpiarResultado);
bloqueTexto.addEventListener('input', limpiarResultado);
inputRemplazar.addEventListener('input', limpiarResultado);

botonLimpiar.addEventListener('click', () => {
    bloqueTexto.value = '';
    inputPalabra.value = '';
    inputRemplazar.value = ''; 
    limpiarResultado();
});


inputPalabra.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        if (inputRemplazar.value.trim() !== '') {
            botonRemplazar.click();
        } else {
            botonBuscar.click();
        }
    }
});

inputRemplazar.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        botonRemplazar.click();
    }
});

bloqueTexto.addEventListener('keypress', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        if (inputRemplazar.value.trim() !== '') {
            botonRemplazar.click();
        } else {
            botonBuscar.click();
        }
    }
});