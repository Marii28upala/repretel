window.addEventListener('DOMContentLoaded', () => {
    // Selectores para el nuevo diseño de cuaderno
    const pages = document.querySelectorAll('.scrapbook-page');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pageCounter = document.getElementById('pageCounter');

    let currentIndex = 0;
    const totalPages = pages.length;

    function renderPage() {
        // Remover 'active' de todas las páginas
        pages.forEach((page, idx) => {
            if (idx === currentIndex) {
                page.classList.add('active');
            } else {
                page.classList.remove('active');
            }
        });

        // Actualizar el contador (Página 1 / 2, etc.)
        if (pageCounter) {
            pageCounter.textContent = `Página ${currentIndex + 1} / ${totalPages}`;
        }

        // Habilitar/Deshabilitar botones
        if (prevBtn) {
            prevBtn.disabled = currentIndex === 0;
        }
        if (nextBtn) {
            nextBtn.disabled = currentIndex === totalPages - 1;
        }
    }

    // Eventos de clic para anterior y siguiente
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentIndex > 0) {
                currentIndex--;
                renderPage();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentIndex < totalPages - 1) {
                currentIndex++;
                renderPage();
            }
        });
    }

    // Inicializar el estado al cargar
    renderPage();
});

//==========================
// LLUVIA DE CORAZONES
//==========================

const contenedor = document.querySelector(".corazones");

function crearCorazon(){

    const corazon = document.createElement("div");

    corazon.className = "corazon";
    const iconos=["💖","💕","💗","💘","💝","💞","🌸","✨"];

corazon.innerHTML=iconos[Math.floor(Math.random()*iconos.length)];

    corazon.style.left = Math.random()*100 + "vw";

    corazon.style.fontSize = (12 + Math.random()*25) + "px";

    corazon.style.animationDuration = (5 + Math.random()*6) + "s";

    corazon.style.opacity = Math.random();

    contenedor.appendChild(corazon);

    setTimeout(()=>{
        corazon.remove();
    },11000);

}

setInterval(crearCorazon,350);

function crearDestello(){

    const estrella=document.createElement("div");

    estrella.className="destello";

    estrella.innerHTML="✨";

    estrella.style.left=Math.random()*window.innerWidth+"px";

    estrella.style.top=Math.random()*window.innerHeight+"px";

    document.body.appendChild(estrella);

    setTimeout(()=>{

        estrella.remove();

    },2000);

}

setInterval(crearDestello,800);

// ==========================
// PARTICULAS MAGICAS
// ==========================


const zonaParticulas =
document.getElementById("particulas");


function crearParticula(){


    const p=document.createElement("div");


    p.className="particula";


    const simbolos=[
        "✨",
        "⭐",
        "✦",
        "✧",
        "💫"
    ];


    p.innerHTML=
    simbolos[
        Math.floor(Math.random()*simbolos.length)
    ];



    p.style.left=
    Math.random()*100+"vw";


    p.style.fontSize=
    (10+Math.random()*25)+"px";


    p.style.animationDuration=
    (4+Math.random()*8)+"s";



    zonaParticulas.appendChild(p);



    setTimeout(()=>{

        p.remove();

    },12000);


}



setInterval(crearParticula,300);