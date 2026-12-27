const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.mobile-menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
};
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

const input = document.getElementById('pesan');
const output = document.getElementById('hasil');
const send = document.getElementById('kirim');
const sample = output.textContent;
const fit = () => {
  const text = input.value.trim();
  const shown = text || sample;
  output.textContent = shown;
  const longest = Math.max(...shown.split(/\s+/).map(w => w.length));
  output.style.setProperty('--len', Math.max(longest, 6));
  const msg = text
    ? `Halo Fams Bakery, saya mau pesan brownies dengan tulisan: "${text}"`
    : 'Halo Fams Bakery, saya mau pesan brownies dengan tulisan custom.';
  send.href = 'https://wa.me/6282315490337?text=' + encodeURIComponent(msg);
};
input.addEventListener('input', fit);
fit();

document.querySelectorAll('video').forEach(video => {
  video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach(other => { if (other !== video) other.pause(); });
  });
});
