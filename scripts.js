window.addEventListener("load", restaurarFormulario);
//1. Ouvir o evento de quandoo usuário sair do campo de cEP
document.getElementById("cep").addEventListener("blur", (evento)=> {
    const elemento = evento.target;
    const cepInformado = elemento.value;
    
    //2. Validar CEP
    if(!(cepInformado.length === 8))
        return;

    //3. Fazer busca do ViaCEP
    //promessa de que o fetch vai buscar esse recurso
    fetch(`https:viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data =>{
            //3.2 processamento da pagina
            if(!data.erro){
                document.getElementById('logradouro').value = data.logradouro;
                document.getElementById('bairro').value = data.bairro;
                document.getElementById('cidade').value = data.localidade;
                document.getElementById('estado').value = data.uf;

                salvarFormulario();
            }else{
                alert("CEP não encontrado.")
            }
        })
        .catch(error => console.error("Erro ao buscar o CEP:", error));

})

function salvarFormulario() {
    const dados = {
        cep: document.getElementById("cep").value,
        logradouro: document.getElementById("logradouro").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value,
        numero: document.getElementById("numero").value,
    };

    localStorage.setItem("endereco", JSON.stringify(dados));
}

function restaurarFormulario() {
    const dadosSalvos = localStorage.getItem("endereco");

    if (dadosSalvos){
        const dados = JSON.parse(dadosSalvos);

        document.getElementById("cep").value = dados.cep || "";
        document.getElementById("logradouro").value = dados.logradouro || "";
        document.getElementById("bairro").value = dados.bairro || "";
        document.getElementById("cidade").value = dados.cidade || "";
        document.getElementById("estado").value = dados.estado || "";
        document.getElementById("numero").value = dados.numero || "";
    }
}


