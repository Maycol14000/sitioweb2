document.addEventListener("DOMContentLoaded", function() {
    
    let paginaActual = window.location.pathname.split("/").pop();


    if (paginaActual === "" || paginaActual === "index.html") {
        
        let nombreGuardado = sessionStorage.getItem("nombreCliente");

        if (!nombreGuardado) {
            
            alert("¡Bienvenido a PERU CUORMI - Filtros y Repuestos!");

            let nombreUsuario = prompt("Por favor, ingresa tu nombre para darte una atención personalizada:");

            if (nombreUsuario !== null && nombreUsuario.trim() !== "") {
                sessionStorage.setItem("nombreCliente", nombreUsuario.trim());
                nombreGuardado = nombreUsuario.trim();
            }
        }

        if (nombreGuardado) {
            let bannerTitulo = document.querySelector(".banner-contenido h2");
            if (bannerTitulo) {
                bannerTitulo.innerText = "¡BIENVENIDO, " + nombreGuardado.toUpperCase() + ", A PERU CUORMI!";
            }
        }
    }

    let botones = document.querySelectorAll(".btn-producto, .btn-masinfo");

    botones.forEach(function(boton) {
        boton.addEventListener("click", function(evento) {
            let deseaInformacion = confirm("¿Deseas solicitar una cotización formal o más información técnica sobre este producto?");
            
            if (!deseaInformacion) {
                evento.preventDefault();
                alert("Entendido. Puedes seguir revisando nuestro catálogo.");
            } else {
                alert("Excelente elección. Serás redirigido a la sección correspondiente.");
            }
        });
    });

    let enlacesMenu = document.querySelectorAll(".menu a");
    let archivoEvaluado = paginaActual === "" ? "index.html" : paginaActual;

    enlacesMenu.forEach(function(enlace) {
        enlace.classList.remove("activo");
        if (enlace.getAttribute("href") === archivoEvaluado) {
            enlace.classList.add("activo");
        }
    });

});