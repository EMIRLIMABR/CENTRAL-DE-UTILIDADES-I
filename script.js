function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function exibirResultado(idElemento, mensagemHTML) {
  const box = document.getElementById(idElemento);
  box.innerHTML = mensagemHTML;
  box.classList.add("ativo");
}

// 1. Calculadora de Descontos
function calcularDesconto() {
  const preco = parseFloat(document.getElementById("preco-original").value);
  const desconto = parseFloat(document.getElementById("percentual-desconto").value);

  if (isNaN(preco) || preco <= 0 || isNaN(desconto) || desconto < 0 || desconto > 100) {
    exibirResultado("resultado-desconto", "Informe um preço válido e um desconto entre 0% e 100%.");
    return;
  }

  const valorEconomizado = preco * (desconto / 100);
  const precoFinal = preco - valorEconomizado;

  exibirResultado(
    "resultado-desconto",
    `<strong>Valor economizado:</strong> ${formatarMoeda(valorEconomizado)}<br>
     <strong>Preço final:</strong> ${formatarMoeda(precoFinal)}`
  );
}

// 2. Calculadora de Parcelas (sem juros)
function calcularParcelas() {
  const valorTotal = parseFloat(document.getElementById("valor-compra").value);
  const parcelas = parseInt(document.getElementById("qtd-parcelas").value, 10);

  if (isNaN(valorTotal) || valorTotal <= 0 || isNaN(parcelas) || parcelas < 1) {
    exibirResultado("resultado-parcelas", "Informe um valor de compra válido e pelo menos 1 parcela.");
    return;
  }

  const valorParcela = valorTotal / parcelas;

  exibirResultado(
    "resultado-parcelas",
    `<strong>${parcelas}x</strong> de <strong>${formatarMoeda(valorParcela)}</strong> sem juros.`
  );
}

// 3. Simulador de Investimentos (juros compostos com aportes mensais)
function simularInvestimento() {
  const inicial = parseFloat(document.getElementById("valor-inicial").value) || 0;
  const aporte = parseFloat(document.getElementById("aporte-mensal").value) || 0;
  const taxaPercentual = parseFloat(document.getElementById("taxa-mensal").value);
  const meses = parseInt(document.getElementById("meses-investimento").value, 10);

  if ((inicial <= 0 && aporte <= 0) || isNaN(taxaPercentual) || taxaPercentual < 0 || isNaN(meses) || meses < 1) {
    exibirResultado("resultado-investimento", "Preencha valores válidos para simular o investimento.");
    return;
  }

  const i = taxaPercentual / 100;
  let montante = inicial;

  for (let m = 1; m <= meses; m++) {
    montante = montante * (1 + i) + aporte;
  }

  const totalInvestido = inicial + aporte * meses;
  const totalJuros = montante - totalInvestido;

  exibirResultado(
    "resultado-investimento",
    `<strong>Total investido:</strong> ${formatarMoeda(totalInvestido)}<br>
     <strong>Rendimento em juros:</strong> ${formatarMoeda(totalJuros)}<br>
     <strong>Montante final:</strong> ${formatarMoeda(montante)}`
  );
}

// 4. Divisor de Despesas
let despesas = [];

function adicionarDespesa() {
  const descInput = document.getElementById("descricao-despesa");
  const valorInput = document.getElementById("valor-despesa");

  const descricao = descInput.value.trim() || `Despesa ${despesas.length + 1}`;
  const valor = parseFloat(valorInput.value);

  if (isNaN(valor) || valor <= 0) {
    exibirResultado("resultado-despesas", "Informe um valor válido para adicionar a despesa.");
    return;
  }

  despesas.push({ descricao, valor });
  descInput.value = "";
  valorInput.value = "";
  atualizarListaDespesas();
}

function atualizarListaDespesas() {
  const lista = document.getElementById("lista-despesas");
  lista.innerHTML = "";

  despesas.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.descricao}</span><strong>${formatarMoeda(item.valor)}</strong>`;
    lista.appendChild(li);
  });
}

function dividirDespesas() {
  const pessoas = parseInt(document.getElementById("qtd-pessoas").value, 10);

  if (despesas.length === 0) {
    exibirResultado("resultado-despesas", "Adicione pelo menos uma despesa antes de dividir.");
    return;
  }

  if (isNaN(pessoas) || pessoas < 1) {
    exibirResultado("resultado-despesas", "Informe uma quantidade válida de pessoas (mínimo 1).");
    return;
  }

  const total = despesas.reduce((soma, item) => soma + item.valor, 0);
  const porPessoa = total / pessoas;

  exibirResultado(
    "resultado-despesas",
    `<strong>Total das despesas:</strong> ${formatarMoeda(total)}<br>
     <strong>Valor por pessoa (${pessoas}):</strong> ${formatarMoeda(porPessoa)}`
  );
}

function limparDespesas() {
  despesas = [];
  atualizarListaDespesas();
  document.getElementById("qtd-pessoas").value = "";
  const box = document.getElementById("resultado-despesas");
  box.innerHTML = "";
  box.classList.remove("ativo");
}