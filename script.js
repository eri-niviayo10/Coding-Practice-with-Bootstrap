// Obtener referencias a los elementos clave del DOM
const formulario = document.getElementById('formulario-tarea');
const nuevaTareaInput = document.getElementById('nueva-tarea');
const listaTareas = document.getElementById('lista-tareas');

// Función para manejar el evento de enviar el formulario
formulario.addEventListener('submit', function(e) {
    // Evitar el envío por defecto del formulario (que recarga la página)
    e.preventDefault(); 
    
    // Obtener el valor del input y limpiar espacios en blanco
    const textoTarea = nuevaTareaInput.value.trim();

    // Validar que el campo no esté vacío
    if (textoTarea !== '') {
        agregarTarea(textoTarea);
        // Limpiar el input después de agregar la tarea
        nuevaTareaInput.value = '';
    }
});

/**
 * Función que crea un nuevo elemento <li> y lo añade a la lista.
 * @param {string} texto El contenido de la tarea.
 */
function agregarTarea(texto) {
    // 1. Crear el nuevo elemento <li>
    const nuevaTarea = document.createElement('li');
    // Le asignamos la clase 'tarea' para los estilos CSS
    nuevaTarea.classList.add('tarea'); 
    
    // 2. Definir el contenido HTML: el texto de la tarea y el <span> para la 'X'
    nuevaTarea.innerHTML = `${texto} <span class="eliminar">x</span>`;

    // 3. Añadir el nuevo <li> a la lista <ul>
    listaTareas.appendChild(nuevaTarea);
}

// Escuchar clics en la lista completa para manejar el check y el eliminar
listaTareas.addEventListener('click', function(e) {
    
    // 1. Marcar/Desmarcar Tarea (al hacer clic en el <li>)
    // El 'e.target' es el elemento donde ocurrió el clic
    if (e.target.classList.contains('tarea')) {
        // Usa toggle para añadir o quitar la clase 'completada'
        e.target.classList.toggle('completada');
        // El CSS se encarga de mostrar/ocultar el span 'x'
    }

    // 2. Eliminar Tarea (al hacer clic en el <span> 'x')
    if (e.target.classList.contains('eliminar')) {
        // Eliminar el elemento padre (que es el <li> de la tarea)
        e.target.parentElement.remove();
    }
});
