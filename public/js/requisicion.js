// Requisición: arma el mensaje de WhatsApp con las partidas escritas.
// Sin JS, el botón ya abre WhatsApp con un saludo genérico.
const form = document.getElementById('req');

if (form) {
  const rows = document.getElementById('req-rows');
  const send = document.getElementById('req-send');
  const count = document.getElementById('req-count');
  const add = document.getElementById('req-add');
  const { intro, empty, wa } = form.dataset;

  const partidas = () =>
    [...rows.querySelectorAll('.req-row')]
      .map((r) => ['qty', 'unit', 'desc'].map((k) => r.querySelector(`[name="${k}"]`).value.trim()).filter(Boolean).join(' '))
      .filter(Boolean);

  const update = () => {
    const p = partidas();
    count.textContent = String(p.length);
    const text = p.length ? `${intro}\n${p.map((l, i) => `${i + 1}. ${l}`).join('\n')}` : empty;
    send.href = `${wa}?text=${encodeURIComponent(text)}`;
  };

  form.addEventListener('input', update);
  form.addEventListener('submit', (e) => { e.preventDefault(); send.click(); });

  add.hidden = false;
  add.addEventListener('click', () => {
    const last = rows.lastElementChild;
    const row = last.cloneNode(true);
    const n = rows.children.length + 1;
    row.querySelector('.req-n').textContent = String(n).padStart(2, '0');
    row.querySelectorAll('input').forEach((i) => {
      i.value = '';
      i.placeholder = '';
      i.setAttribute('aria-label', i.getAttribute('aria-label').replace(/\d+$/, String(n)));
    });
    rows.appendChild(row);
    row.querySelector('input').focus();
  });

  update();

  const float = document.querySelector('.whatsapp-float');
  if (float && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => float.classList.toggle('is-tucked', e.isIntersecting), { threshold: 0.15 }).observe(form);
  }
}
