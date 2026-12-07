import './ui/style.css';
import { startBirth } from './ui/birth';
import { endingEra } from './engine/life';
import type { Era } from './engine/types';
import { showCodex } from './ui/codex';
import { applyFontScale, applyMotion, startGame } from './ui/game';
import { setVolumes, startMusic } from './ui/sound';
import { dailySeed, load } from './ui/storage';
import { showHome, showLoading, showTitle, type CodexTab, type TitleActions } from './ui/title';

const app = document.getElementById('app')!;
const data = load();
applyMotion();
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

/** 다회차 정보를 담아 출생 연출을 시작한다 */
function beginBirth(inherit?: NonNullable<Parameters<typeof startBirth>[2]>['life'], seed?: number, daily?: string, era?: Era) {
  startBirth(app, (s) => startGame(app, s, data, afterLife), {
    seed,
    daily,
    era,
    first: data.history.length === 0, // 첫 생: 출생 화면을 가볍게
    reveal: data.history.length === 1, // 두 번째 생: 숨겨 두었던 장면이 처음 나온다
    life: inherit ?? { past: data.meta.lastLife, world: data.meta.thread ? [...data.meta.world, `thread_${data.meta.thread}`] : data.meta.world },
    calamityMissed: inherit ? 0 : calamityMissed(),
  });
}
/** 마지막으로 종언을 만난 뒤 지나간 생의 수 (기록은 최신이 앞) */
function calamityMissed() {
  const i = data.history.findIndex((h) => h.contractor === 'calamity');
  return i < 0 ? data.history.length : i;
}

/** 같은 운명 다시 살기: 천 년 전·왕의 생이었으면 다시 그 시대로 */
const replay = (seed: number, era?: Era) => beginBirth(undefined, seed, undefined, era);
const home = () => showHome(app, data, actions);
const codex = (tab: CodexTab) => showCodex(app, data, home, replay, tab);

const actions: TitleActions = {
  begin: () => beginBirth(),
  resume: () => data.current && startGame(app, data.current, data, afterLife),
  daily: (date) => beginBirth(undefined, dailySeed(date), date),
  replay,
  codex,
};

const afterLife = (to?: 'codex' | 'heir' | 'replay') => {
  if (to === 'codex') return codex('codex');
  const last = data.history[0];
  if (to === 'replay' && last) return replay(Number(last.id), endingEra(last.ending));
  if (to === 'heir' && last) {
    return beginBirth({
      inherit: { kind: last.contractor, family: last.family, rank: last.rank ?? 2, pastName: last.erased ? '이름 없는 자' : last.name, parentId: last.id },
      world: data.meta.world,
    });
  }
  home();
};

// 첫 화면: 인장이 차오르는 로딩 → 밤의 하이델 표지 → (누르면) 홈
showLoading(app, () => showTitle(app, data, actions));

// 오프라인 플레이. 개발 서버에서는 캐시가 수정을 가리므로 프로덕션 빌드에서만 등록한다.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
}
