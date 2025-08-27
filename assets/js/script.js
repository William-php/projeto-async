const form = document.forms[0];
const cep = document.getElementById("cep");

const requestEndereco = async (meuCep, callBack) => {
    const res = await fetch(`https://viacep.com.br/ws/${meuCep}/json/`);
    const dados = await res.json();
    callBack(dados);
}

const popularDados = (dadosEndereco) => {
    form["logradouro"].value = dadosEndereco?.logradouro;
    form["bairro"].value = dadosEndereco?.bairro;
    form["cidade"].value = dadosEndereco?.localidade;
    form["estado"].value = dadosEndereco?.estado;
    form["complemento"].value = dadosEndereco?.complemento;
}
cep.addEventListener("change", () => {
    requestEndereco(cep.value, popularDados);    
})