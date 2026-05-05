async function exibirValore() {
    try {

        const response = await fetch('../JS/dados.json');
        if (!response.ok) {
            throw new Error("Não é posível carregar o arquivo json");

        }
        const dados = await response.json();


        const identificacao = document.getElementById('identificaçao');
        const informacao = document.getElementById('informaçaoNome');
        identificacao.innerHTML = dados.identificaçao;
         informacao.innerHTML = dados.InformaçaoNome;
     }
    catch (error) {
        console.error(error)
    }
}
exibirValore()