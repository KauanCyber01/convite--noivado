
const musica = document.getElementById("musicaConvite");

// Volume fixo
musica.volume = 0.65;

// Inicia a música no primeiro toque ou clique
document.addEventListener("click", iniciarMusica, { once: true });

document.addEventListener("touchstart", iniciarMusica, { once: true });

function iniciarMusica() {

    if (musica.paused) {

        musica.play()
            .then(() => {
                console.log("Música iniciada!");
            })
            .catch((erro) => {
                console.log("Não foi possível iniciar a música:", erro);
            });

    }

}
