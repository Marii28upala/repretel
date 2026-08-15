const frases = [

"Hay personas que iluminan nuestra vida con su amor...",

"Que convierten una casa en un verdadero hogar...",

"Que nos enseñan a levantarnos cuando caemos...",

"Que siempre están para abrazarnos...",

"Hoy queremos darte las gracias por todo...",

"Porque tú eres el corazón de nuestra familia. ❤️"

];

const texto = document.getElementById("texto");

const boton = document.getElementById("continuar");

let indice = 0;

function mostrarFrase(){

texto.style.opacity=0;

setTimeout(()=>{

texto.innerHTML=frases[indice];

texto.style.opacity=1;

indice++;

if(indice<frases.length){

setTimeout(mostrarFrase,4200);

}else{

setTimeout(()=>{

boton.style.display="inline-block";

},3500);

}

},900);

}

mostrarFrase();

boton.onclick=()=>{

window.location.href="video.html";
 
}