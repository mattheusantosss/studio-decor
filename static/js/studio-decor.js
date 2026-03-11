(function () {
  'use strict';

  // —— Simulador de Venda Futura
  var simulador = {
    step: 1,
    investimento: 25000,
    prazo: null,
    tipoProjeto: null,
    prazos: [
      { meses: 6, label: '6 meses' },
      { meses: 12, label: '12 meses' },
      { meses: 24, label: '24 meses' },
      { meses: 36, label: '36 meses' },
      { meses: 48, label: '48 meses' }
    ],
    tipos: [
      'Cozinha',
      'Dormitórios',
      'Casa completa',
      'Investimento (Airbnb / locação)',
      'Studio',
      'Outro'
    ]
  };

  function formatBRL(n) {
    return 'R$ ' + Number(n).toLocaleString('pt-BR');
  }

  function showStep(step) {
    simulador.step = step;
    document.querySelectorAll('.sd-simulador-step').forEach(function (el) { el.classList.remove('active'); });
    document.querySelectorAll('.sd-simulador-dot').forEach(function (el) { el.classList.remove('active'); });
    var stepEl = document.getElementById('simuladorStep' + step);
    var dotEl = document.querySelector('.sd-simulador-dot[data-step="' + step + '"]');
    if (stepEl) stepEl.classList.add('active');
    if (dotEl) dotEl.classList.add('active');
  }

  function buildPrazoOptions() {
    var container = document.getElementById('simuladorPrazoOptions');
    if (!container) return;
    container.innerHTML = '';
    simulador.prazos.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sd-simulador-option' + (simulador.prazo === opt.meses ? ' selected' : '');
      btn.textContent = opt.label;
      btn.addEventListener('click', function () {
        simulador.prazo = opt.meses;
        container.querySelectorAll('.sd-simulador-option').forEach(function (b) { b.classList.remove('selected'); });
        btn.classList.add('selected');
      });
      container.appendChild(btn);
    });
  }

  function buildTipoOptions() {
    var container = document.getElementById('simuladorTipoOptions');
    if (!container) return;
    container.innerHTML = '';
    simulador.tipos.forEach(function (tipo) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sd-simulador-option' + (simulador.tipoProjeto === tipo ? ' selected' : '');
      btn.textContent = tipo;
      btn.style.textAlign = 'left';
      btn.addEventListener('click', function () {
        simulador.tipoProjeto = tipo;
        container.querySelectorAll('.sd-simulador-option').forEach(function (b) { b.classList.remove('selected'); });
        btn.classList.add('selected');
      });
      container.appendChild(btn);
    });
  }

  function renderResult() {
    var container = document.getElementById('simuladorResult');
    if (!container) return;
    var parcela = simulador.prazo ? Math.round(simulador.investimento / simulador.prazo) : 0;
    container.innerHTML =
      '<div class="box"><p class="sd-section-desc" style="margin:0 0 .5rem;">Valor total do projeto</p><p class="big" style="color:var(--studio-terracotta);">' + formatBRL(simulador.investimento) + '</p></div>' +
      '<div class="box"><p class="sd-section-desc" style="margin:0 0 .5rem;">Prazo escolhido</p><p class="big" style="color:var(--studio-terracotta);">' + simulador.prazo + ' meses</p></div>' +
      '<div class="box highlight"><p style="margin:0 0 .5rem;">Parcela mensal estimada</p><p class="big" style="font-size:2rem;">' + formatBRL(parcela) + '/mês</p><p style="font-size:.875rem; opacity:.9;">Sem juros</p></div>' +
      '<div class="box" style="border:2px solid var(--studio-beige);"><p style="margin:0;"><strong>Tipo de projeto:</strong> ' + (simulador.tipoProjeto || '') + '</p><p style="margin:.5rem 0 0;">Entrega após ciclo de pagamentos.<br/>Saldo remanescente (se houver): pode quitar ou parcelar.</p></div>';
  }

  function initSimulador() {
    var range = document.getElementById('simuladorRange');
    var valorEl = document.getElementById('simuladorValor');
    if (range && valorEl) {
      range.addEventListener('input', function () {
        simulador.investimento = parseInt(range.value, 10);
        valorEl.textContent = formatBRL(simulador.investimento);
      });
    }

    document.getElementById('simuladorNext1') && document.getElementById('simuladorNext1').addEventListener('click', function () { buildPrazoOptions(); showStep(2); });
    document.getElementById('simuladorBack2') && document.getElementById('simuladorBack2').addEventListener('click', function () { showStep(1); });
    document.getElementById('simuladorNext2') && document.getElementById('simuladorNext2').addEventListener('click', function () {
      if (simulador.prazo) { buildTipoOptions(); showStep(3); }
    });
    document.getElementById('simuladorBack3') && document.getElementById('simuladorBack3').addEventListener('click', function () { showStep(2); });
    document.getElementById('simuladorNext3') && document.getElementById('simuladorNext3').addEventListener('click', function () {
      if (simulador.tipoProjeto) { renderResult(); showStep(4); }
    });
    document.getElementById('simuladorBack4') && document.getElementById('simuladorBack4').addEventListener('click', function () { showStep(3); });
    document.getElementById('simuladorNext4') && document.getElementById('simuladorNext4').addEventListener('click', function () { showStep(5); });
    document.getElementById('simuladorReset') && document.getElementById('simuladorReset').addEventListener('click', function () {
      simulador.step = 1;
      simulador.investimento = 25000;
      simulador.prazo = null;
      simulador.tipoProjeto = null;
      var r = document.getElementById('simuladorRange');
      if (r) { r.value = 25000; }
      if (valorEl) valorEl.textContent = formatBRL(25000);
      showStep(1);
    });
  }

  // —— Formulário de contato (WhatsApp)
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = (document.getElementById('nome') && document.getElementById('nome').value) || '';
      var whatsapp = (document.getElementById('whatsapp') && document.getElementById('whatsapp').value) || '';
      var bairro = (document.getElementById('bairro') && document.getElementById('bairro').value) || '';
      var estagio = (form.querySelector('input[name="estagio"]:checked') && form.querySelector('input[name="estagio"]:checked').value) || '';
      var objetivo = (form.querySelector('input[name="objetivo"]:checked') && form.querySelector('input[name="objetivo"]:checked').value) || '';
      var msg = 'Olá! Gostaria de solicitar um orçamento.\n\nNome: ' + nome + '\nWhatsApp: ' + whatsapp + '\nBairro: ' + bairro + '\nEstágio do Imóvel: ' + estagio + '\nObjetivo: ' + objetivo;
      var url = 'https://wa.me/5511991464789?text=' + encodeURIComponent(msg);
      window.open(url, '_blank');
    });
  }

  // —— Carrossel portfólio
  var carousel = document.getElementById('portfolioCarousel');
  var prevBtn = document.querySelector('.sd-carousel-prev');
  var nextBtn = document.querySelector('.sd-carousel-next');
  if (carousel && prevBtn && nextBtn) {
    var items = carousel.querySelectorAll('.sd-carousel-item');
    var total = items.length;
    var index = 0;
    function scrollTo(i) {
      index = (i + total) % total;
      var el = items[index];
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    }
    prevBtn.addEventListener('click', function () { scrollTo(index - 1); });
    nextBtn.addEventListener('click', function () { scrollTo(index + 1); });
  }

  initSimulador();
})();
