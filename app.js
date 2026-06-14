const container_imagem_gato = document.getElementById("imagem_gato");
const btn_gerar_imagem = document.getElementById("btn_gerar_img");

btn_gerar_imagem.addEventListener("click", gerarImagemGato);

async function gerarImagemGato() {
    const resultado_gato = await fetch("https://api.thecatapi.com/v1/images/search");

    const img_gato = await resultado_gato.json();

    container_imagem_gato.src = img_gato[0].url;
}


