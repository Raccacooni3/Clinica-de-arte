document.addEventListener("DOMContentLoaded", function() {

    // 1. Seleccionamos todas las secciones y los links del menú
    const secciones = document.querySelectorAll("[data-section]");
    const navLinks  = document.querySelectorAll("[data-target]");

    // 2. Función que oculta todo
    function ocultarTodo() {
        secciones.forEach(s => s.classList.add('hidden'));
    }

    // 3. Función que muestra una sección por su id
    function mostrar(id) {
        document.getElementById(id).classList.remove('hidden');
    }

    // 4. Al cargar la página, mostramos servicios por defecto
    ocultarTodo();
    mostrar('servicios');

    // 5. Cuando el usuario hace click en un link del menú
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const destino = link.getAttribute('data-target');
            ocultarTodo();
            mostrar(destino);

               //historial del navegador (opcional, para que el botón "atrás" funcione)
               history.pushState(null, null, `#${destino}`);
        });
    });

            // 6. Manejar el evento popstate para que el botón "atrás" funcione
    window.addEventListener('popstate', function() {
        const hash = location.hash.substring(1); // quitar el #
        if (hash) {
            ocultarTodo();
            mostrar(hash);
        } else {
            ocultarTodo();
            mostrar('servicios'); // mostrar servicios por defecto si no hay hash
        }
    });
});