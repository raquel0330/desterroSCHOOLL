
// NAVEGAÇÃO ENTRE AS TELAS

const titles = {
    inicio: "Dashboard",
    reconhecimento: "Reconhecimento facial",
    alunos: "Alunos",
    frequencia: "Frequência",
    relatorios: "Relatórios"
};

document.querySelectorAll(".nav").forEach(button => {

    button.addEventListener("click", () => {

        const page = button.dataset.view;

        document.querySelectorAll(".view").forEach(view => {
            view.classList.remove("show");
        });

        document.getElementById("view-" + page).classList.add("show");

        document.querySelectorAll(".nav").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        document.getElementById("headerTitle").textContent = titles[page];

        document.getElementById("sidebar").classList.remove("open");
    });

});


// MENU PARA CELULAR

document.getElementById("mobileMenu").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
});


// SAIR DO SISTEMA

document.getElementById("logout").addEventListener("click", () => {
    window.location.href = "telaInicial.html";
});


// DATA ATUAL

document.getElementById("today").textContent =
    new Intl.DateTimeFormat("pt-BR", {
        dateStyle: "long"
    }).format(new Date());


// CADASTRO DE ALUNOS

let students = [
    { name: "Maria Eduarda Santos", classroom: "9º Ano A" },
    { name: "João Pedro Silva", classroom: "9º Ano A" },
    { name: "Ana Clara Oliveira", classroom: "9º Ano B" },
    { name: "Pedro Henrique Lima", classroom: "9º Ano B" },
    { name: "Gabriel Martins", classroom: "9º Ano C" }
];

const rows = document.getElementById("studentRows");

function renderStudents(filter = "") {

    const filtered = students.filter(student =>
        (student.name + " " + student.classroom)
        .toLowerCase()
        .includes(filter.toLowerCase())
    );

    rows.innerHTML = filtered.map(student => `
        <tr>
            <td>${student.name}</td>
            <td>${student.classroom}</td>
            <td><span class="pill ok">Ativo</span></td>
        </tr>
    `).join("") || "<tr><td colspan='3'>Nenhum aluno encontrado.</td></tr>";

    document.getElementById("total").textContent =
        320 + Math.max(0, students.length - 5);
}

renderStudents();


// PESQUISAR ALUNOS

document.getElementById("searchStudent").addEventListener("input", event => {
    renderStudents(event.target.value);
});


// MOSTRAR FORMULÁRIO

document.getElementById("showForm").addEventListener("click", () => {
    document.getElementById("studentForm").classList.toggle("hidden");
});


// SALVAR NOVO ALUNO

document.getElementById("studentForm").addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();

    const classroom = document.getElementById("studentClass").value.trim();

    if (!name || !classroom) return;

    students.push({
        name: name,
        classroom: classroom
    });

    renderStudents(document.getElementById("searchStudent").value);

    event.target.reset();

    event.target.classList.add("hidden");

    alert("Aluno cadastrado com sucesso!");

});


// SIMULAÇÃO DE RECONHECIMENTO FACIAL

document.getElementById("scanButton").addEventListener("click", () => {

    document.getElementById("scanMessage").textContent =
        "Simulação concluída";

    document.getElementById("scanResult").innerHTML = `
        <h3>Identificação simulada</h3>

        <br>

        <p><strong>Maria Eduarda Santos</strong></p>

        <br>

        <p class="muted">
            Matrícula: 2026001
            <br>
            Turma: 9º Ano A
            <br>
            Horário demonstrativo: 07:15
        </p>

        <br>

        <span class="pill ok">
            Presença registrada na demonstração
        </span>
    `;

});
