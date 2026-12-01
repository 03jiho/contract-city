import './ui/style.css';
import { ENDINGS } from './content/endings';
import { UI } from './content/strings';
import { startBirth } from './ui/birth';
import { showCodex } from './ui/codex';
import { parseFate, registryNo } from './ui/endingCard';
import { applyFontScale, applyMotion, fontButton, startGame } from './ui/game';
import { setMood, setVolumes, soundControl, startMusic } from './ui/sound';
import { dailyDate, dailySeed, load, save } from './ui/storage';

const app = document.getElementById('app')!;
const data = load();
applyMotion(data.settings.motion);
applyFontScale(data.settings.fontScale);
setVolumes(data.settings);
// 배경음은 첫 클릭·키 입력 때 시작한다 (브라우저 자동재생 정책)
const kick = () => {
  startMusic();
  document.removeEventListener('pointerdown', kick);
  document.removeEventListener('keydown', kick);
};
document.addEventListener('pointerdown', kick);
document.addEventListener('keydown', kick);

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** 표지: 큰 제목 + 세계 설정 숫자 + 출생 등록 + 최근 생애 장부 */
function showTitle() {
  app.innerHTML = '';
  setMood('calm');
  const cover = el('div', 'cover');
  const sound = soundControl(data.settings, () => save(data));
  const tools = el('div', 'cover-tools');
  tools.append(fontButton(data.settings, () => save(data)), sound);
  cover.append(tools);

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

  // 출생: 이름은 연출 중에 짓는다
  const form = el('div', 'register');
  const start = el('button', 'btn primary big', UI.start);
  start.onclick = () => beginBirth();
  form.append(start, el('p', 'register-hint', UI.registerHint));
  // 운명 번호로 태어나기: 엔딩 카드에 적힌 번호를 넣으면 같은 출생을 다시 산다
  const fate = el('form', 'fate-form');
  const fateInput = el('input');
  fateInput.placeholder = UI.fatePlaceholder;
  fateInput.maxLength = 7;
  fateInput.autocomplete = 'off';
  fateInput.setAttribute('aria-label', UI.fatePlaceholder);
  const fateBtn = el('button', 'btn', UI.fateStart);
  const fateErr = el('p', 'fate-err');
  fateErr.setAttribute('role', 'alert');
  fate.append(fateInput, fateBtn, fateErr);
  fate.onsubmit = (e) => {
    e.preventDefault();
    const seed = parseFate(fateInput.value);
    if (seed == null) {
      fateErr.textContent = UI.fateInvalid;
      fateInput.focus();
      return;
    }
    replay(seed);
  };
  form.append(fate);
  // 오늘의 운명: 오늘(한국 날짜) 모두가 같은 출생으로 태어난다
  const today = dailyDate();
  const daily = el('div', 'daily');
  const dailyBtn = el('button', 'btn daily-btn', UI.dailyStart(today));
  dailyBtn.onclick = () => beginBirth(undefined, dailySeed(today), today);
  daily.append(dailyBtn);
  const doneToday = data.history.find((h) => h.daily === today);
  daily.append(el('p', 'daily-note', doneToday ? UI.dailyDone(ENDINGS[doneToday.ending].name) : UI.dailyHint));
  form.append(daily);
  main.append(form);

  const links = el('div', 'cover-links');
  const current = data.current;
  if (current) {
    const resume = el('button', 'btn resume', UI.resumeLife(current.flags.includes('name_erased') ? UI.erasedName : current.name, current.age));
    resume.onclick = () => startGame(app, current, data, afterLife);
    links.append(resume);
  }
  const codexBtn = el('button', 'btn ghost', `${UI.codex} →`);
  codexBtn.onclick = () => showCodex(app, data, showTitle, replay);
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

/** 다회차 정보를 담아 출생 연출을 시작한다 */
function beginBirth(inherit?: NonNullable<Parameters<typeof startBirth>[2]>['life'], seed?: number, daily?: string) {
  const fragments = data.codex.endings.length - data.meta.fragmentsSpent;
  startBirth(app, (s) => startGame(app, s, data, afterLife), {
    seed,
    daily,
    life: inherit ?? { past: data.meta.lastLife, world: data.meta.world },
    rerolls: fragments,
    onReroll: () => {
      data.meta.fragmentsSpent++;
      save(data);
      beginBirth();
    },
  });
}

const replay = (seed: number) => beginBirth(undefined, seed);

const afterLife = (to?: 'codex' | 'heir' | 'replay') => {
  if (to === 'codex') return showCodex(app, data, showTitle, replay);
  const last = data.history[0];
  if (to === 'replay' && last) return replay(Number(last.id));
  if (to === 'heir' && last) {
    return beginBirth({
      inherit: { kind: last.contractor, family: last.family, rank: last.rank ?? 2, pastName: last.erased ? '이름 없는 자' : last.name, parentId: last.id },
      world: data.meta.world,
    });
  }
  showTitle();
};

showTitle();

// 오프라인 플레이. 개발 서버에서는 캐시가 수정을 가리므로 프로덕션 빌드에서만 등록한다.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
}
