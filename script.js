/* =========================================================
   script.js
   Aqui vive todo o comportamento interativo da página.
   ========================================================= */

/* ---------------------------------------------------------
   1. BOTÃO DE CHAMADA PARA AÇÃO (CTA)
   Ao clicar, a página rola suavemente até a seção de inscrição
   e o campo de nome já recebe o foco, pronto para digitar.
--------------------------------------------------------- */
const ctaButton = document.getElementById("ctaButton");

ctaButton.addEventListener("click", () => {
  document.getElementById("inscricao").scrollIntoView({ behavior: "smooth" });
  document.getElementById("nome").focus({ preventScroll: true });
});

/* ---------------------------------------------------------
   2. ENVIO DO FORMULÁRIO — com validação própria e visível
   Em vez de depender só da validação automática do navegador
   (que pode passar despercebida), checamos nome e e-mail aqui
   mesmo. Se algo estiver errado, mostramos uma mensagem clara
   e a mensagem de agradecimento NÃO aparece.
--------------------------------------------------------- */
const formInscricao = document.getElementById("formInscricao");
const agradecimento = document.getElementById("agradecimento");
const nomeAgradecimento = document.getElementById("nomeAgradecimento");
const erroFormulario = document.getElementById("erroFormulario");

function formularioEhValido() {
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  let mensagem = "";
  if (nome === "") {
    mensagem = "Preencha o campo Nome antes de confirmar.";
  } else if (email === "") {
    mensagem = "Preencha o campo E-mail antes de confirmar.";
  } else if (!emailValido) {
    mensagem = "Digite um e-mail válido (ex: nome@exemplo.com).";
  }

  if (mensagem) {
    erroFormulario.textContent = mensagem;
    erroFormulario.classList.remove("hidden");
    return false;
  }

  erroFormulario.classList.add("hidden");
  return true;
}

formInscricao.addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede o recarregamento da página

  // Só chega na mensagem de agradecimento se os dados forem validados aqui.
  if (!formularioEhValido()) {
    return;
  }

  const nome = document.getElementById("nome").value.trim();
  formInscricao.classList.add("hidden");
  nomeAgradecimento.textContent = nome;
  agradecimento.classList.remove("hidden");
});

/* ---------------------------------------------------------
   3. CONSUMO DA API VIACEP — via JSONP (não via fetch)
   Por quê: abrindo a página direto do computador (file://),
   o fetch() pode ser bloqueado por CORS dependendo do navegador,
   porque a "origem" da página vira null. JSONP contorna isso
   carregando a resposta como uma tag <script> em vez de fazer
   uma requisição sujeita a CORS — é a própria técnica que o
   ViaCEP recomenda no site oficial deles para esse cenário.
--------------------------------------------------------- */
const cepInput = document.getElementById("cep");
const cidadeInput = document.getElementById("cidade");
const estadoInput = document.getElementById("estado");
const cepStatus = document.getElementById("cepStatus");

function buscarEnderecoPorCep() {
  // Remove tudo que não for número (traço, espaço etc.)
  const cep = cepInput.value.replace(/\D/g, "");

  // Um CEP brasileiro válido tem 8 dígitos
  if (cep.length !== 8) {
    cepStatus.textContent = "";
    return;
  }

  cepStatus.textContent = "Buscando endereço...";

  // Nome único para a função de callback, evitando conflito
  // caso o usuário dispare duas buscas em sequência.
  const nomeCallback = "receberEnderecoViaCep_" + Date.now();
  const script = document.createElement("script");

  function limpar() {
    delete window[nomeCallback];
    script.remove();
  }

  // Se em 6 segundos nada responder (sem internet, API fora do ar
  // etc.), avisamos o usuário em vez de deixar o campo travado.
  const tempoLimite = setTimeout(() => {
    cepStatus.textContent = "Não foi possível buscar o CEP agora. Preencha manualmente.";
    limpar();
  }, 6000);

  // O ViaCEP devolve um script que CHAMA essa função global com
  // os dados do endereço como argumento — por isso ela precisa
  // existir em "window" antes do <script> ser inserido na página.
  window[nomeCallback] = (dados) => {
    clearTimeout(tempoLimite);

    if (dados.erro) {
      cepStatus.textContent = "CEP não encontrado. Preencha cidade/estado manualmente.";
    } else {
      cidadeInput.value = dados.localidade;
      estadoInput.value = dados.uf;
      cepStatus.textContent = "Endereço encontrado ✓";
    }
    limpar();
  };

  script.src = `https://viacep.com.br/ws/${cep}/json/?callback=${nomeCallback}`;
  script.onerror = () => {
    clearTimeout(tempoLimite);
    cepStatus.textContent = "Não foi possível buscar o CEP agora. Preencha manualmente.";
    limpar();
  };

  document.body.appendChild(script);
}

cepInput.addEventListener("input", buscarEnderecoPorCep);

/* ---------------------------------------------------------
   4. ANIMAÇÃO DE ENTRADA AO ROLAR A PÁGINA (scroll reveal)
--------------------------------------------------------- */
const prefereMenosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const elementosParaRevelar = document.querySelectorAll(".reveal");

if (prefereMenosMovimento) {
  elementosParaRevelar.forEach((el) => el.classList.add("reveal--visible"));
} else {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("reveal--visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elementosParaRevelar.forEach((el) => observador.observe(el));
}
