import './ui/style.css';
import { ENDINGS } from './content/endings';
import { NAMES } from './content/names';
import { UI } from './content/strings';
import { newLife } from './engine/life';
import { showCodex } from './ui/codex';
import { registryNo } from './ui/endingCard';
import { applyMotion, startGame } from './ui/game';
import { load } from './ui/storage';

const app = document.getElementById('app')!;
const data = load();
const randomName = () => NAMES[Math.floor(Math.random() * NAMES.length)];
applyMotion(data.settings.motion);

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** 표지: 큰 제목 + 세계 설정 숫자 + 출생 등록 + 최근 생애 장부 */
function showTitle() {
  app.innerHTML = '';
  const cover = el('div', 'cover');

  const main = el('section', 'cover-main');
  main.append(el('p', 'cover-label', UI.coverLabel));
  const h1 = el('h1', 'cover-title');
  h1.append(el('span', '', '계약의'), el('span', '', '도시'));
  const seal = el('span', 'seal', '契');
  seal.setAttribute('aria-hidden', 'true');
  h1.append(seal);
  main.append(h1, el('p', 'cover-lede', UI.coverLede));

  const facts = el('dl', 'facts');
  for (const [n, label] of UI.facts) {
    const d = el('div');
    d.append(el('dt', 'num', n), el('dd', '', label));
    facts.append(d);
  }
  main.append(facts);

  // 출생 등록
  const form = el('form', 'register');
  const label = el('label', 'register-field');
  label.append(el('span', '', UI.nameLabel));
  const input = el('input');
  input.maxLength = 12;
  input.autocomplete = 'off';
  input.value = randomName();
  label.append(input);
  const reroll = el('button', 'btn', UI.reroll);
  reroll.type = 'button';
  reroll.onclick = () => (input.value = randomName());
  const start = el('button', 'btn primary', UI.start);
  start.type = 'submit';
  form.append(label, reroll, start, el('p', 'register-hint', UI.registerHint));
  form.onsubmit = (e) => {
    e.preventDefault();
    const seed = (Math.random() * 2 ** 32) >>> 0;
    startGame(app, newLife(seed, input.value), data, afterLife);
  };
  main.append(form);

  const links = el('div', 'cover-links');
  const current = data.current;
  if (current) {
    const resume = el('button', 'btn resume', UI.resumeLife(current.flags.includes('name_erased') ? UI.erasedName : current.name, current.age));
    resume.onclick = () => startGame(app, current, data, afterLife);
    links.append(resume);
  }
  const codexBtn = el('button', 'btn ghost', `${UI.codex} →`);
  codexBtn.onclick = () => showCodex(app, data, showTitle);
  links.append(codexBtn);
  main.append(links);
  cover.append(main);

  // 최근 생애 (있을 때만)
  if (data.history.length) {
    const side = el('aside', 'cover-side');
    side.append(el('h2', '', UI.recentLives));
    const ol = el('ol', 'recent');
    for (const r of data.history.slice(0, 6)) {
      const li = el('li');
      li.append(
        el('span', 'num reg', registryNo(Number(r.id))),
        el('span', 'nm', r.erased ? UI.erasedName : r.name),
        el('span', 'num', `${r.deathAge}`),
        el('span', 'end', ENDINGS[r.ending].name),
      );
      ol.append(li);
    }
    side.append(ol);
    cover.append(side);
  }

  app.append(cover);
  (current ? (links.firstElementChild as HTMLElement) : start).focus();
}

const afterLife = (to?: 'codex') => (to === 'codex' ? showCodex(app, data, showTitle) : showTitle());

showTitle();

// 오프라인 플레이. 개발 서버에서는 캐시가 수정을 가리므로 프로덕션 빌드에서만 등록한다.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
}
