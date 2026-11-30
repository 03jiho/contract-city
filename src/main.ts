import './ui/style.css';
import { NAMES } from './content/names';
import { UI } from './content/strings';
import { newLife } from './engine/life';
import { showCodex } from './ui/codex';
import { applyMotion, startGame } from './ui/game';
import { load } from './ui/storage';

const app = document.getElementById('app')!;
const data = load();
const randomName = () => NAMES[Math.floor(Math.random() * NAMES.length)];
applyMotion(data.settings.motion);

function showTitle() {
  app.innerHTML = `
    <section class="title">
      <h1></h1>
      <p class="tagline"></p>
      <label class="name-field"><span></span><input id="name" maxlength="12" autocomplete="off" /></label>
      <div class="row">
        <button id="reroll" type="button"></button>
        <button id="start" type="button" class="primary"></button>
      </div>
      <button id="resume" type="button" class="resume" hidden></button>
      <button id="codex" type="button" class="link"></button>
    </section>`;
  app.querySelector('h1')!.textContent = UI.title;
  app.querySelector('.tagline')!.textContent = UI.tagline;
  app.querySelector('.name-field span')!.textContent = UI.nameLabel;
  const input = app.querySelector<HTMLInputElement>('#name')!;
  const reroll = app.querySelector<HTMLButtonElement>('#reroll')!;
  const start = app.querySelector<HTMLButtonElement>('#start')!;
  const resume = app.querySelector<HTMLButtonElement>('#resume')!;
  reroll.textContent = UI.reroll;
  start.textContent = UI.start;
  input.value = randomName();
  const codexBtn = app.querySelector<HTMLButtonElement>('#codex')!;
  codexBtn.textContent = UI.codex;
  codexBtn.onclick = () => showCodex(app, data, showTitle);

  const begin = () => {
    const seed = (Math.random() * 2 ** 32) >>> 0;
    startGame(app, newLife(seed, input.value), data, afterLife);
  };
  reroll.onclick = () => (input.value = randomName());
  start.onclick = begin;
  input.onkeydown = (e) => e.key === 'Enter' && begin();

  // 진행 중인 생애가 있으면 이어하기
  const current = data.current;
  if (current) {
    resume.hidden = false;
    resume.textContent = UI.resumeLife(current.flags.includes('name_erased') ? UI.erasedName : current.name, current.age);
    resume.onclick = () => startGame(app, current, data, afterLife);
    resume.focus();
  } else {
    start.focus();
  }
}

const afterLife = (to?: 'codex') => (to === 'codex' ? showCodex(app, data, showTitle) : showTitle());

showTitle();

// 오프라인 플레이. 개발 서버에서는 캐시가 수정을 가리므로 프로덕션 빌드에서만 등록한다.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
}
