
const formulario = document.getElementById("loginForm");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if (usuario.trim() !== "" && senha.trim() !== "") {
        window.location.href = "dashboard.html";
    }
});
