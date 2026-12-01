let state = JSON.parse(localStorage.getItem('gracia_data')) || {
  name: 'Красотка', kkal: 0, kkalGoal: 1500, water: 0, waterGoal: 2000,
  theme: 'theme-pion', pin: '1234', foods: [], body: ''
};

function saveData() {
  localStorage.setItem('gracia_data', JSON.stringify(state));
  render();
}

function checkPin() {
  const val = document.getElementById('pin-input').value;
  if (val === state.pin) {
    document.getElementById('pin-screen').style.display = 'none';
    document.getElementById('app-main').style.display = 'block';
    render();
    showDayMenu('Пн');
  } else {
    alert('Неверный код (по умолчанию: 1234)');
  }
}

function render() {
  document.body.className = state.theme;
  document.getElementById('user-greeting').innerText = state.name + ', твой личный ритм красоты';
  document.getElementById('kkal-now').innerText = state.kkal;
  document.getElementById('kkal-goal').innerText = state.kkalGoal;
  document.getElementById('kkal-bar').value = state.kkal;
  document.getElementById('kkal-bar').max = state.kkalGoal;
  document.getElementById('water-now').innerText = state.water;
  document.getElementById('water-goal').innerText = state.waterGoal;
  document.getElementById('water-bar').value = state.water;
  document.getElementById('water-bar').max = state.waterGoal;
  document.getElementById('body-saved').innerText = state.body;
  const list = document.getElementById('food-list');
  list.innerHTML = state.foods.map(f => `<li>${f.name} — <b>${f.kkal} ккал</b></li>`).join('');
}

function switchTab(tab) {
  document.querySelectorAll('.tab').forEach(el => el.style.display = 'none');
  document.getElementById('tab-' + tab).style.display = 'block';
}

function addWater(ml) {
  state.water += ml;
  saveData();
}

function saveBody() {
  const w = document.getElementById('weight-input').value;
  const t = document.getElementById('waist-input').value;
  if (w || t) {
    state.body = `Замеры: вес ${w || '-'} кг, талия ${t || '-'} см`;
    saveData();
  }
}

function showDayMenu(day) {
  const data = weeklyMenu[day];
  let html = `<p style="margin:8px 0;"><b>Итого за день: ${data.kkal} ккал</b></p><ul>`;
  data.meals.forEach(m => { html += `<li>${m.name} — <b>${m.kkal} ккал</b></li>`; });
  html += `</ul><button style="margin-top:10px; width:100%;" onclick="addDayToDiary('${day}')">+ Добавить весь день в дневник</button>`;
  document.getElementById('menu-content').innerHTML = html;
}

function addDayToDiary(day) {
  weeklyMenu[day].meals.forEach(m => {
    state.foods.push({ name: m.name, kkal: m.kkal });
    state.kkal += m.kkal;
  });
  saveData();
  alert('Рацион на ' + day + ' добавлен!');
}

function addCustomFood() {
  const name = document.getElementById('food-name').value;
  const kkal = Number(document.getElementById('food-kkal').value);
  if (name && kkal > 0) {
    state.foods.push({ name, kkal });
    state.kkal += kkal;
    document.getElementById('food-name').value = '';
    document.getElementById('food-kkal').value = '';
    saveData();
  }
}

let timerInt = null, sec = 420;
function startTimer() {
  if (timerInt) return;
  timerInt = setInterval(() => {
    if (sec > 0) {
      sec--;
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      document.getElementById('timer-display').innerText = `${m}:${s}`;
    } else { clearInterval(timerInt); timerInt = null; alert('Тренировка завершена!'); }
  }, 1000);
}
function stopTimer() { clearInterval(timerInt); timerInt = null; }

function openSettings() {
  document.getElementById('set-name').value = state.name;
  document.getElementById('set-kkal').value = state.kkalGoal;
  document.getElementById('set-water').value = state.waterGoal;
  document.getElementById('set-theme').value = state.theme;
  document.getElementById('settings-modal').style.display = 'block';
}

function saveSettings() {
  state.name = document.getElementById('set-name').value || state.name;
  state.kkalGoal = Number(document.getElementById('set-kkal').value) || state.kkalGoal;
  state.waterGoal = Number(document.getElementById('set-water').value) || state.waterGoal;
  state.theme = document.getElementById('set-theme').value;
  document.getElementById('settings-modal').style.display = 'none';
  saveData();
}
