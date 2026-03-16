// ============================================================
//  APP.JS — Breviarium Romanum
//  Controla navegação de data, hora canônica, e renderização
// ============================================================

// ── State ────────────────────────────────────────────────────
let state = {
  rite: '1962',
  date: new Date(),
  hour: null,   // set after rite selection
};

// ── DOM refs ─────────────────────────────────────────────────
const dateLabel       = document.getElementById('date-label');
const dateLiturgical  = document.getElementById('date-liturgical');
const hoursNav        = document.getElementById('hours-nav');
const officeContent   = document.getElementById('office-content');
const currentHourName = document.getElementById('current-hour-name');
const currentHourBadge= document.getElementById('current-hour-badge');

// ── Init ─────────────────────────────────────────────────────
function init() {
  state.hour = getCurrentHourId(state.rite);
  bindRiteButtons();
  bindDateButtons();
  render();
}

// ── Rite buttons ─────────────────────────────────────────────
function bindRiteButtons() {
  document.querySelectorAll('.rite-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.rite-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.rite = btn.dataset.rite;
      state.hour = getCurrentHourId(state.rite);
      render();
    });
  });
}

// ── Date navigation ───────────────────────────────────────────
function bindDateButtons() {
  document.getElementById('prev-day').addEventListener('click', () => {
    state.date = new Date(state.date);
    state.date.setDate(state.date.getDate() - 1);
    render();
  });
  document.getElementById('next-day').addEventListener('click', () => {
    state.date = new Date(state.date);
    state.date.setDate(state.date.getDate() + 1);
    render();
  });
}

// ── Render ────────────────────────────────────────────────────
function render() {
  renderDateDisplay();
  renderHoursNav();
  renderOffice();
}

function renderDateDisplay() {
  const { civil, liturgical } = formatDateLabel(state.date);
  dateLabel.textContent = civil;
  dateLiturgical.textContent = liturgical;
}

function renderHoursNav() {
  const hours = getHoursForRite(state.rite);
  const nowHour = getCurrentHourId(state.rite);

  hoursNav.innerHTML = '';
  hours.forEach(h => {
    const btn = document.createElement('button');
    btn.className = 'hour-btn';
    btn.textContent = h.label;
    btn.dataset.id = h.id;

    if (h.id === state.hour) btn.classList.add('active');
    if (h.id === nowHour)    btn.classList.add('current-hour');

    btn.addEventListener('click', () => {
      state.hour = h.id;
      document.querySelectorAll('.hour-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      fadeAndRenderOffice();
    });

    hoursNav.appendChild(btn);
  });

  // Current hour badge
  const currentH = hours.find(h => h.id === nowHour);
  if (currentH) {
    currentHourName.textContent = currentH.label;
    currentHourBadge.style.display = 'flex';
  }
}

function fadeAndRenderOffice() {
  officeContent.classList.add('fading');
  setTimeout(() => {
    officeContent.classList.remove('fading');
    renderOffice();
  }, 280);
}

function renderOffice() {
  const texts = state.rite === '1962' ? TEXTS_1962 : TEXTS_NOVUS;

  // Try specific date key first, then fallback to "default"
  const dateKey = state.date.toISOString().slice(0, 10);
  const dayTexts = texts[dateKey] || texts['default'];

  if (!dayTexts) {
    officeContent.innerHTML = emptyState('Nenhum texto disponível para este rito.');
    return;
  }

  const horaData = dayTexts[state.hour];
  if (!horaData) {
    officeContent.innerHTML = emptyState(`Texto de <em>${state.hour}</em> não inserido ainda.<br>Adicione-o em <code>data/texts-${state.rite}.js</code>.`);
    return;
  }

  officeContent.innerHTML = renderHora(horaData);
}

// ── Section renderers ─────────────────────────────────────────
function renderHora(hora) {
  let html = `
    <h2 class="hour-title">${hora.titulo}</h2>
    ${hora.subtitulo ? `<p class="hour-subtitle">${hora.subtitulo}</p>` : ''}
  `;

  hora.sections.forEach(sec => {
    html += renderSection(sec);
  });

  return html;
}

function renderSection(sec) {
  switch (sec.type) {

    case 'divider':
      return `<div class="section-divider">✦ ✧ ✦</div>`;

    case 'rubric':
      return `<p class="rubric">${sec.text}</p>`;

    case 'heading':
      return `<h3 class="section-heading">${sec.text}</h3>`;

    case 'antiphon':
      return `<div class="antiphon"><em>Ant.</em> ${sec.text}</div>`;

    case 'doxology':
      return `<p class="doxology">${sec.text}</p>`;

    case 'versicle': {
      let html = '';
      if (sec.v) html += `
        <div class="versicle">
          <span class="versicle-marker">℣.</span>
          <span class="versicle-text">${sec.v}</span>
        </div>`;
      if (sec.r) html += `
        <div class="versicle">
          <span class="versicle-marker">℟.</span>
          <span class="versicle-text">${sec.r}</span>
        </div>`;
      return html;
    }

    case 'lectio': {
      const cls = sec.dropcap ? 'lectio drop-cap' : 'lectio';
      return `<p class="${cls}">${sec.text}</p>`;
    }

    case 'psalm': {
      let html = `<div class="psalm-block">`;
      sec.verses.forEach(v => {
        html += `<p class="latin-text">`;
        html += `<sup class="psalm-verse-num">${v.num}</sup>`;
        html += `${v.a}`;
        if (v.b) html += ` <span class="psalm-asterisk">*</span> ${v.b}`;
        html += `</p>`;
      });
      html += `</div>`;
      return html;
    }

    default:
      return '';
  }
}

// ── Empty state ───────────────────────────────────────────────
function emptyState(msg) {
  return `
    <div class="empty-state">
      <span class="empty-cross">✠</span>
      <p>${msg}</p>
    </div>
  `;
}

// ── Start ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init);
