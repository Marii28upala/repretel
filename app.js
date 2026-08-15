const boton = document.getElementById("startBtn");

boton.addEventListener("click", () => {

    boton.innerHTML = "Preparando sorpresa... ❤️";
    boton.disabled = true;

    setTimeout(() => {
        window.location.href = "intro.html";
    }, 2500);

});