<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8" />
  <title>Jogo das Regiões do Brasil</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f0f8ff;
      padding: 20px;
    }
    h1 {
      color: #006400;
    }
    .question {
      margin-top: 20px;
    }
    button {
      margin: 5px;
      padding: 10px 20px;
      font-size: 16px;
      cursor: pointer;
    }
    #result {
      margin-top: 20px;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <h1>Jogo das Regiões do Brasil</h1>
  <div id="quiz-container">
    <div id="question" class="question"></div>
    <div id="options"></div>
    <div id="result"></div>
  </div>

  <script>
    const perguntas = [
      {
        pergunta: "Qual região do Brasil é conhecida por sua floresta amazônica?",
        opcoes: ["Norte", "Sul", "Centro-Oeste", "Sudeste"],
        respostaCorreta: "Norte"
      },
      {
        pergunta: "Qual região é famosa pelas praias e clima quente?",
        opcoes: ["Sul", "Sudeste", "Norte", "Nordeste"],
        respostaCorreta: "Nordeste"
      },
      {
        pergunta: "Qual região inclui o estado de São Paulo?",
        opcoes: ["Sul", "Sudeste", "Centro-Oeste", "Norte"],
        respostaCorreta: "Sudeste"
      },
      {
        pergunta: "Qual região é conhecida por suas planícies e cerrado?",
        opcoes: ["Centro-Oeste", "Sul", "Nordeste", "Norte"],
        respostaCorreta: "Centro-Oeste"
      },
      {
        pergunta: "Qual região fica ao sul do Brasil?",
        opcoes: ["Sul", "Norte", "Sudeste", "Centro-Oeste"],
        respostaCorreta: "Sul"
      }
    ];

    let perguntaAtual = 0;
    let acertos = 0;

    const questionDiv = document.getElementById('question');
    const optionsDiv = document.getElementById('options');
    const resultDiv = document.getElementById('result');

    function mostrarPergunta() {
      const p = perguntas[perguntaAtual];
      questionDiv.textContent = p.pergunta;
      optionsDiv.innerHTML = '';

      p.opcoes.forEach(opcao => {
        const btn = document.createElement('button');
        btn.textContent = opcao;
        btn.onclick = () => verificarResposta(opcao);
        optionsDiv.appendChild(btn);
      });
    }

    function verificarResposta(opcaoSelecionada) {
      const p = perguntas[perguntaAtual];
      if (opcaoSelecionada === p.respostaCorreta) {
        acertos++;
        resultDiv.textContent = 'Correto!';
      } else {
        resultDiv.textContent = `Errado! A resposta correta é ${p.respostaCorreta}.`;
      }

      perguntaAtual++;
      if (perguntaAtual < perguntas.length) {
        setTimeout(() => {
          resultDiv.textContent = '';
          mostrarPergunta();
        }, 1000);
      } else {
        setTimeout() =>

