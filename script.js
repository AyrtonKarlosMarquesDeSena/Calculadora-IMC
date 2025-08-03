document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.getElementById("calc-form");

  formulario.addEventListener("submit", function (e) {
    resetarMensagemError();

    const altura = document.getElementById("altura").value;
    const peso = document.getElementById("peso").value;
    const nome = document.getElementById("campoNome").value;

    if (!validarCampo()) {
      e.preventDefault();
    }

    if (altura !== "" && peso !== "" && nome !== "") {
      e.preventDefault();
      calcularImc();
    }

    let dados = new FormData(formulario);
    for ([chave, valor] of dados) {
      console.log(chave + ":" + valor);
    }
  });

  function validarCampo() {
    let campoObrigatorio = document.querySelectorAll(".obrigatorio");

    let camposValidos = true;

    for (let i = 0; i < campoObrigatorio.length; i++) {
      let campo = campoObrigatorio[i];
      if (campo.value.trim() === "" || campo.value === null) {
        exibirError(campo, "Campo Obrigatorio");
        camposValidos = false;
      }
    }
    return camposValidos;
  }

  function exibirError(elemento, frase) {
    let menssageError = elemento.parentElement.querySelector(".error-mensage");
    menssageError.textContent = frase;
    menssageError.style.display = "block";
  }

  function resetarMensagemError() {
    let mensagem = document.querySelectorAll(".error-mensage");

    for (let i = 0; i < mensagem.length; i++) {
      mensagem[i].textContent = "";
    }
  }

  function calcularImc() {
    const nome = document.getElementById("campoNome").value;
    const resultado = document.getElementById("resultado");
    const altura = document.getElementById("altura").value;
    const peso = document.getElementById("peso").value;
    const valorOculto = document.getElementById("valorOculto");
    let p = document.createElement("p");

    let categoria = "";

    let valorImc = peso / (altura * altura);
    resultado.innerHTML = "";

    if (valorImc < 18.5) {
      p.textContent = `${nome} você tem ${altura} de altura, com ${peso}Kg. você estar abaixo do peso ideal. Valor do teste IMC deu ${valorImc.toFixed(
        2
      )}`;
      resultado.style.backgroundColor = "orange";
      categoria = "Abaixo do peso";
    } else if (valorImc < 25) {
      p.textContent = `${nome} você tem ${altura} de altura, com ${peso}Kg. você estar com o peso ideal, Parabens. Valor do teste IMC deu ${valorImc.toFixed(
        2
      )}`;
      categoria = "Peso ideal";
      resultado.style.backgroundColor = "green";
    } else if (valorImc < 30) {
      p.textContent = `${nome} você tem ${altura} de altura, com ${peso}Kg. você estar a cima do peso ideal. Valor do teste IMC deu ${valorImc.toFixed(
        2
      )}`;
      categoria = "A cima do peso";
      resultado.style.backgroundColor = "#fbff00ff";
      p.style.color = "#333333";
    } else if (valorImc > 30) {
      p.textContent = `${nome} você tem ${altura} de altura, com ${peso}Kg. você estar com o obesidade. Valor do teste IMc deu ${valorImc.toFixed(
        2
      )}`;
      categoria = "Obesidade";
      resultado.style.backgroundColor = "red";
    }
    valorOculto.value = categoria;
    resultado.appendChild(p);
  }
});
