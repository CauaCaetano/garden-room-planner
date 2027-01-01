// the sheet: every line the homeowner changes redraws the room
const $ = s => document.querySelector(s), q = new URLSearchParams(location.hash.slice(1)), tam = () => { $('#tam').textContent = `${(+$('#w').value).toFixed(1)} x ${(+$('#d').value).toFixed(1)} m`; };
for (const [s, g, k] of [['#sc', '.tabuas', 'c'], ['#sp', '.portas', 'p']]) { const e = $(s), v = q.get(k); if (v && [...e.options].some(o => o.value === v)) e.value = v; e.addEventListener('change', () => $(`${g} [data-${k}="${CSS.escape(e.value)}"]`).click()); }
new MutationObserver(tam).observe($('#ficha'), {childList: true}); tam();
$('#cep').addEventListener('input', e => { const p = e.target.selectionStart; e.target.value = e.target.value.toUpperCase(); e.target.setSelectionRange(p, p); });
