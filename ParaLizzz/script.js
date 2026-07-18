const gato = document.getElementById("gato");

const titulo = document.getElementById("titulo");

const boton = document.getElementById("boton");

const sobre = document.getElementById("sobre");


boton.addEventListener("click", ()=>{

    gato.src="images/gato_feliz.png";

    titulo.innerHTML="¡¡Gracias!! ❤️";

    boton.style.display="none";

    setTimeout(()=>{

        titulo.innerHTML="Tengo algo muy especial para ti.<br><br>Haz clic en el sobre ❤️";

        sobre.style.display="block";

    },2000);

});


sobre.addEventListener("click",()=>{

    window.open("carta.pdf","_blank");

});