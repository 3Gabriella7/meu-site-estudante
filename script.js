
const formulario = document.getElementById("formConsulta");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();

    if (codigo === "") {
        alert("Digite um código para continuar.");
        return;
    }

    window.location.href = "carteirinha.html";

});
