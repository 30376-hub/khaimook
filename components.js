/* สคริปต์ร่วมทุกหน้า: เมนูมือถือ + Lightbox (Navbar/Footer อยู่ใน HTML แต่ละหน้าแล้ว) */
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('menu-btn');
  if (btn) btn.onclick = () => document.getElementById('mobile-menu').classList.toggle('hidden');

  const lb = document.createElement('div');
  lb.className = 'hidden fixed inset-0 z-50 bg-black/85 flex-col items-center justify-center p-4';
  lb.innerHTML = `<button class="absolute top-4 right-6 text-white text-4xl" aria-label="ปิด">&times;</button>
    <img id="lb-img" class="max-h-[80vh] max-w-full rounded-lg shadow-2xl object-contain" alt="">
    <p id="lb-cap" class="text-white mt-3 text-sm"></p>`;
  document.body.appendChild(lb);
  const close = () => { lb.classList.add('hidden'); lb.classList.remove('flex'); };
  lb.onclick = e => { if (e.target.id !== 'lb-img') close(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.querySelectorAll('img.lb').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      document.getElementById('lb-img').src = img.src.replace(/w=\d+/, 'w=1600');
      document.getElementById('lb-cap').textContent = img.alt;
      lb.classList.remove('hidden'); lb.classList.add('flex');
    });
  });
});
