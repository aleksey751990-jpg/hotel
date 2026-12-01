
const NTFY_TOPIC = 'hotel_panorama_aleksey';

// 1. Загрузка своих фото и видео на страницу
document.getElementById('mediaUpload').addEventListener('change', function(e) {
  const gallery = document.getElementById('gallery');
  for (const file of e.target.files) {
    const url = URL.createObjectURL(file);
    const card = document.createElement('div');
    card.className = 'card';
    const media = file.type.startsWith('video')
      ? `<video src="${url}" controls></video>`
      : `<img src="${url}" alt="Фото отеля">`;
    card.innerHTML = `${media}<div class="card-body"><h3>Новое медиа</h3><p>${file.name}</p></div>`;
    gallery.appendChild(card);
  }
});

// 2. Отправка бронирования на iPhone (ntfy.sh)
document.getElementById('bookingForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const status = document.getElementById('statusMsg');
  const text = `Бронь отеля!\nИмя: ${guestName.value}\nТел: ${guestPhone.value}\nНомер: ${roomType.value}\nЗаезд: ${checkIn.value}`;
  status.textContent = 'Отправка заявки...';
  try {
    await fetch('https://ntfy.sh' + NTFY_TOPIC, { method: 'POST', body: text });
    status.textContent = 'Заявка отправлена! Мы скоро свяжемся с вами.';
    this.reset();
  } catch {
    status.textContent = 'Ошибка сети. Попробуйте ещё раз.';
  }
});

// 3. Работа виджета ИИ-администратора
const aiBox = document.getElementById('aiBox');
document.getElementById('aiToggle').onclick = () => aiBox.classList.toggle('hidden');
document.getElementById('aiClose').onclick = () => aiBox.classList.add('hidden');

document.getElementById('aiForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const input = document.getElementById('aiText');
  const chat = document.getElementById('aiChat');
  const q = input.value.trim();
  if (!q) return;

  chat.innerHTML += `<div class="msg user">${q}</div>`;
  input.value = '';

  const low = q.toLowerCase();
  let ans = 'Подскажите ваш вопрос подробнее, или оставьте телефон в форме бронирования — администратор перезвонит за 5 минут!';
  if (low.includes('цен') || low.includes('стоим') || low.includes('сколько')) ans = 'Стандарт Плюс — 4 900 ₽/сутки, Люкс Панорама — 7 500 ₽/сутки (завтрак и бассейн включены).';
  else if (low.includes('заезд') || low.includes('выезд') || low.includes('время')) ans = 'Заезд с 14:00, выезд до 12:00. Ранний заезд возможен по согласованию.';
  else if (low.includes('завтрак') || low.includes('еда') || low.includes('питание')) ans = 'Завтрак «шведский стол» проходит с 08:00 до 11:00 и уже включён в стоимость номера.';
  else if (low.includes('парков') || low.includes('машин')) ans = 'Для гостей отеля работает бесплатная охраняемая парковка на территории.';
  else if (low.includes('бассейн') || low.includes('спа')) ans = 'Тёплый открытый бассейн и лаунж-зона доступны гостям бесплатно с 09:00 до 22:00.';

  setTimeout(() => {
    chat.innerHTML += `<div class="msg bot">${ans}</div>`;
    chat.scrollTop = chat.scrollHeight;
  }, 300);
});
