let questoesAtuais = [];

function trocarTela(id) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

const temas = [
  "Educação no Brasil",
  "Tecnologia e sociedade",
  "Saúde mental",
  "Sustentabilidade",
  "Desigualdade social"
];

async function iniciarProva() {
  trocarTela("provaTela");

  // tema aleatório
  const tema = temas[Math.floor(Math.random() * temas.length)];
  document.getElementById("tema").innerText = "Tema: " + tema;

  const res = await fetch("https://api.enem.dev/v1/exams/2020/questions");
  const data = await res.json();

  let todas = data.questions;

  // GARANTIR 30 QUESTÕES
  while (todas.length < 30) {
    todas = todas.concat(todas);
  }

  questoesAtuais = todas.slice(0, 30);

  let letras = ["A", "B", "C", "D", "E"];
  let html = "";

  questoesAtuais.forEach((q, i) => {
    html += `<div class="questao">
      <p><b>Questão ${i + 1} (Questão ${q.index} - ENEM 2020)</b></p>
      <p>${q.title}</p>`;

    q.alternatives.forEach((alt, index) => {
      html += `
        <label>
          <input type="radio" name="q${i}" value="${alt.isCorrect}">
          <b>${letras[index]})</b> ${alt.text}
        </label>
      `;
    });

    html += "</div>";
  });

  document.getElementById("prova").innerHTML = html;
}

function corrigirRedacao(texto) {
  let palavras = texto.split(" ").length;
  let nota = 0;

  if (palavras > 100) nota += 200;
  if (palavras > 200) nota += 200;
  if (texto.includes("portanto")) nota += 200;
  if (texto.includes("sociedade")) nota += 200;
  if (texto.includes("problema")) nota += 200;

  return nota;
}

function avaliarCurso(nota) {
  if (nota >= 700) return "✅ Você tem nível para cursos concorridos!";
  if (nota >= 500) return "⚠️ Pode passar em cursos medianos.";
  return "❌ Ainda não atinge a nota necessária.";
}

function finalizarTudo() {
  let acertos = 0;

  questoesAtuais.forEach((q, i) => {
    const resp = document.querySelector(`input[name="q${i}"]:checked`);
    if (resp && resp.value === "true") acertos++;
  });

  let notaProva = (acertos / 30) * 1000;

  const texto = document.getElementById("redacao").value;
  const notaRedacao = corrigirRedacao(texto);

  let notaFinal = (notaProva + notaRedacao) / 2;

  let status = avaliarCurso(notaFinal);

  document.getElementById("resultado").innerHTML = `
    <p><b>Acertos:</b> ${acertos}/30</p>
    <p><b>Nota Prova:</b> ${notaProva.toFixed(0)}</p>
    <p><b>Nota Redação:</b> ${notaRedacao}</p>
    <p><b>Nota Final:</b> ${notaFinal.toFixed(0)}</p>
    <p><b>Resultado:</b> ${status}</p>
  `;

  trocarTela("resultadoTela");
}

function voltarInicio() {
  trocarTela("inicio");
}