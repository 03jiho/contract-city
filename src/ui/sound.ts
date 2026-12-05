// 소리: 파일 없이 Web Audio로 합성한다.
//   효과음(play)   : 선택, 혈서, 연출
//   배경음(music)  : 낮게 깔리는 드론 + 드문드문 울리는 종소리. 위기(붉은 화면) 때는 불협화음과 심장 박동.
// 배경음·효과음은 각각 볼륨을 따로 가진다. 브라우저 정책상 첫 클릭 이후에만 소리가 난다.
import { UI } from '../content/strings';

type Cue = 'choice' | 'oath' | 'glory' | 'dread' | 'mystery' | 'doom' | 'end' | 'drip' | 'tick' | 'stamp' | 'crack' | 'shatter' | 'bells';
export type Mood = 'calm' | 'crisis';

export interface SoundSettings {
  sound: boolean; // false = 음소거
  musicVolume: number; // 0~1
  sfxVolume: number; // 0~1
}

let ctx: AudioContext | null = null;
let sfxBus: GainNode | null = null;
let musicBus: GainNode | null = null;
const vol: SoundSettings = { sound: true, musicVolume: 0.5, sfxVolume: 0.8 };

function audio(): AudioContext | null {
  try {
    if (!ctx) {
      ctx = new AudioContext();
      sfxBus = ctx.createGain();
      musicBus = ctx.createGain();
      sfxBus.connect(ctx.destination);
      musicBus.connect(ctx.destination);
      applyVolumes();
      // 다른 탭으로 가면 멈춘다
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) void ctx?.suspend();
        else void ctx?.resume();
      });
    }
    if (ctx.state === 'suspended' && !document.hidden) void ctx.resume();
    return ctx;
  } catch {
    return null; // 오디오를 못 쓰는 환경
  }
}

const musicLevel = () => (vol.sound ? vol.musicVolume * 0.6 : 0);

function applyVolumes() {
  if (!ctx || !sfxBus || !musicBus) return;
  const t = ctx.currentTime;
  sfxBus.gain.setTargetAtTime(vol.sound ? vol.sfxVolume : 0, t, 0.05);
  musicBus.gain.cancelScheduledValues(t);
  musicBus.gain.setTargetAtTime(musicLevel(), t, 0.2);
}

export function setVolumes(v: Partial<SoundSettings>) {
  Object.assign(vol, v);
  applyVolumes();
}

// ── 효과음 ───────────────────────────────────────────────────
function tone(a: AudioContext, out: AudioNode, freq: number, start: number, dur: number, type: OscillatorType, gain: number, glideTo?: number) {
  const o = a.createOscillator();
  const g = a.createGain();
  const t0 = a.currentTime + start;
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(out);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

function noise(a: AudioContext, out: AudioNode, start: number, dur: number, gain: number, lowpass: number) {
  const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = a.createBufferSource();
  src.buffer = buf;
  const f = a.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = lowpass;
  const g = a.createGain();
  g.gain.value = gain;
  src.connect(f).connect(g).connect(out);
  src.start(a.currentTime + start);
}

/** 큰 연출 동안 배경음을 잠시 줄인다 */
function duck(a: AudioContext, seconds: number) {
  if (!musicBus) return;
  const t = a.currentTime;
  musicBus.gain.cancelScheduledValues(t);
  musicBus.gain.setTargetAtTime(musicLevel() * 0.25, t, 0.1);
  musicBus.gain.setTargetAtTime(musicLevel(), t + seconds, 1.2);
}

export function play(cue: Cue) {
  const a = audio();
  if (!a || !sfxBus || !vol.sound) return;
  const out = sfxBus;
  if (cue !== 'choice') duck(a, cue === 'doom' || cue === 'shatter' ? 5 : 3);
  switch (cue) {
    case 'choice':
      tone(a, out, 660, 0, 0.08, 'triangle', 0.05);
      break;
    case 'oath': // 낮게 깔리는 울림 + 타는 소리
      tone(a, out, 55, 0, 2.4, 'sawtooth', 0.12, 40);
      tone(a, out, 110, 0.9, 1.6, 'sine', 0.08);
      noise(a, out, 0.9, 1.4, 0.18, 1800);
      break;
    case 'glory': // 올라가는 종소리
      [523, 659, 784, 1047, 1319].forEach((f, i) => tone(a, out, f, i * 0.12, 1.6, 'sine', 0.07));
      break;
    case 'dread': // 쿵 + 금 가는 소리
      tone(a, out, 70, 0, 1.6, 'sine', 0.35, 30);
      noise(a, out, 0, 0.9, 0.35, 600);
      tone(a, out, 233, 0.25, 1.2, 'sawtooth', 0.04, 220);
      break;
    case 'doom': // 땅이 꺼지는 저음 + 두 번의 쿵 + 갈라지는 하늘
      tone(a, out, 41, 0, 4.5, 'sawtooth', 0.22, 27);
      tone(a, out, 55, 0, 4, 'sine', 0.3, 30);
      noise(a, out, 0, 1.4, 0.5, 400);
      noise(a, out, 1.2, 1.2, 0.45, 300);
      tone(a, out, 311, 0.6, 3, 'sawtooth', 0.03, 293);
      tone(a, out, 330, 0.6, 3, 'sawtooth', 0.03, 349);
      noise(a, out, 2.2, 2.2, 0.2, 2600);
      break;
    case 'mystery':
      tone(a, out, 392, 0, 2.2, 'sine', 0.06);
      tone(a, out, 466, 0.4, 2.0, 'sine', 0.05);
      tone(a, out, 587, 0.8, 1.8, 'triangle', 0.04);
      break;
    case 'drip': // 유리판에 떨어지는 핏방울
      tone(a, out, 1400, 0, 0.18, 'sine', 0.06, 500);
      break;
    case 'tick': // 등급 눈금에 불이 들어옴
      tone(a, out, 880, 0, 0.06, 'triangle', 0.035);
      break;
    case 'stamp': // 도장이 찍힘
      tone(a, out, 90, 0, 0.5, 'sine', 0.3, 45);
      noise(a, out, 0, 0.12, 0.25, 900);
      break;
    case 'crack': // 유리에 금이 가는 날카로운 소리
      tone(a, out, 2400, 0, 0.12, 'square', 0.03, 900);
      noise(a, out, 0, 0.25, 0.3, 5200);
      tone(a, out, 180, 0, 0.6, 'sine', 0.18, 60);
      break;
    case 'shatter': // 화면이 깨져 흩어진다: 와장창 + 아주 낮은 울림
      noise(a, out, 0, 1.6, 0.55, 7000);
      noise(a, out, 0.05, 1.2, 0.35, 2400);
      [3100, 2700, 3500, 2300, 4100].forEach((f, i) => tone(a, out, f, 0.02 + i * 0.07, 0.4, 'triangle', 0.025, f * 0.6));
      tone(a, out, 38, 0, 4, 'sine', 0.35, 26);
      break;
    case 'bells': // 대성당의 큰 종 세 번 (배음이 어긋난 종소리) + 마지막에 올라가는 금빛 종
      [0, 0.85, 1.7].forEach((s) => {
        tone(a, out, 98, s, 3.2, 'sine', 0.22);
        tone(a, out, 196, s, 2.6, 'sine', 0.12);
        tone(a, out, 233, s, 2.2, 'sine', 0.07);
        tone(a, out, 294, s, 1.8, 'triangle', 0.05);
        tone(a, out, 523, s, 1.2, 'sine', 0.03);
        noise(a, out, s, 0.08, 0.12, 3000);
      });
      [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(a, out, f, 2.3 + i * 0.1, 1.8, 'sine', 0.06));
      break;
    case 'end':
      tone(a, out, 196, 0, 3, 'sine', 0.1);
      tone(a, out, 294, 0.3, 2.6, 'sine', 0.06);
      break;
  }
}

// ── 배경음 ───────────────────────────────────────────────────
// D 단조 오음계. 낮은 음일수록 자주 나온다.
const BELLS = [146.83, 174.61, 196.0, 220.0, 261.63, 293.66, 349.23, 392.0];
let mood: Mood = 'calm';
let started = false;
let tension: GainNode | null = null; // 위기 때만 들리는 불협 드론
let nextBell = 0;
let nextBeat = 0;

export function setMood(m: Mood) {
  if (m === mood) return;
  mood = m;
  if (ctx && tension) tension.gain.setTargetAtTime(m === 'crisis' ? 0.05 : 0, ctx.currentTime, 1.5);
}

/** 첫 클릭 때 한 번 부른다. 이후 계속 흐른다 (볼륨 0이면 안 들릴 뿐). */
export function startMusic() {
  const a = audio();
  if (!a || !musicBus || started) return;
  started = true;
  const bus = musicBus;

  // 메아리
  const echo = a.createDelay(1);
  echo.delayTime.value = 0.48;
  const feedback = a.createGain();
  feedback.gain.value = 0.38;
  const wet = a.createGain();
  wet.gain.value = 0.5;
  echo.connect(feedback).connect(echo);
  echo.connect(wet).connect(bus);

  // 드론: 근음 + 5도, 천천히 숨 쉬는 필터
  const filter = a.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 320;
  filter.Q.value = 2;
  const lfo = a.createOscillator();
  const lfoDepth = a.createGain();
  lfo.frequency.value = 0.045;
  lfoDepth.gain.value = 160;
  lfo.connect(lfoDepth).connect(filter.frequency);
  lfo.start();
  const drone = a.createGain();
  drone.gain.setValueAtTime(0.0001, a.currentTime);
  drone.gain.exponentialRampToValueAtTime(0.09, a.currentTime + 6); // 서서히 올라온다
  filter.connect(drone).connect(bus);
  for (const [f, detune] of [[73.42, -6], [73.42, 7], [110.0, 0]] as const) {
    const o = a.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = f;
    o.detune.value = detune;
    o.connect(filter);
    o.start();
  }
  // 위기: 트라이톤(근음 × √2)이 섞여 든다
  tension = a.createGain();
  tension.gain.value = mood === 'crisis' ? 0.05 : 0;
  const t = a.createOscillator();
  t.type = 'sawtooth';
  t.frequency.value = 103.83;
  t.connect(tension).connect(filter);
  t.start();

  const bell = (time: number, freq: number, gain: number) => {
    for (const [mult, g, type] of [[1, gain, 'sine'], [2.01, gain * 0.35, 'triangle']] as const) {
      const o = a.createOscillator();
      const env = a.createGain();
      o.type = type;
      o.frequency.value = freq * mult;
      env.gain.setValueAtTime(0.0001, time);
      env.gain.exponentialRampToValueAtTime(g, time + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, time + 4.5);
      o.connect(env);
      env.connect(bus);
      env.connect(echo);
      o.start(time);
      o.stop(time + 4.6);
    }
  };
  const beat = (time: number) => {
    const o = a.createOscillator();
    const env = a.createGain();
    o.frequency.setValueAtTime(62, time);
    o.frequency.exponentialRampToValueAtTime(38, time + 0.25);
    env.gain.setValueAtTime(0.0001, time);
    env.gain.exponentialRampToValueAtTime(0.22, time + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.3);
    o.connect(env).connect(bus);
    o.start(time);
    o.stop(time + 0.35);
  };

  // 앞을 내다보는 스케줄러 (타이머가 밀려도 소리는 정확한 시각에)
  nextBell = a.currentTime + 2;
  nextBeat = a.currentTime + 1;
  window.setInterval(() => {
    if (!ctx || ctx.state !== 'running') return;
    const ahead = ctx.currentTime + 0.4;
    if (nextBell < ctx.currentTime - 1) nextBell = ctx.currentTime; // 멈췄다 돌아오면 밀린 음을 몰아 치지 않는다
    if (nextBeat < ctx.currentTime - 1) nextBeat = ctx.currentTime;
    while (nextBell < ahead) {
      const pool = mood === 'crisis' ? BELLS.slice(0, 5) : BELLS;
      const f = pool[Math.floor(Math.random() ** 1.6 * pool.length)];
      bell(nextBell, f, mood === 'crisis' ? 0.045 : 0.035);
      if (Math.random() < 0.25) bell(nextBell + 0.24, pool[Math.floor(Math.random() * pool.length)], 0.02); // 가끔 두 음
      nextBell += mood === 'crisis' ? 0.9 + Math.random() * 0.8 : 2.2 + Math.random() * 2.6;
    }
    while (nextBeat < ahead) {
      if (mood === 'crisis') {
        beat(nextBeat); // 두근-
        beat(nextBeat + 0.28); // 두근
      }
      nextBeat += 1.15;
    }
  }, 200);
}

// ── 소리 설정 패널 (게임 상단·표지에서 같이 쓴다) ──────────────
function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** "소리" 버튼 + 펼치는 패널 (배경음·효과음 볼륨, 음소거). onChange에서 저장한다. */
export function soundControl(settings: SoundSettings, onChange: () => void): HTMLElement {
  const wrap = el('div', 'sound-ctl');
  const btn = el('button', 'btn', UI.sound);
  btn.setAttribute('aria-haspopup', 'true');
  btn.setAttribute('aria-expanded', 'false');
  const panel = el('div', 'sound-panel');
  panel.hidden = true;

  const slider = (label: string, key: 'musicVolume' | 'sfxVolume') => {
    const row = el('label', 'sound-row');
    const value = el('span', 'num', `${Math.round(settings[key] * 100)}`);
    const input = el('input');
    input.type = 'range';
    input.min = '0';
    input.max = '100';
    input.step = '5';
    input.value = String(Math.round(settings[key] * 100));
    input.oninput = () => {
      settings[key] = Number(input.value) / 100;
      value.textContent = input.value;
      if (settings[key] > 0) settings.sound = true; // 볼륨을 올리면 음소거도 풀린다
      sync();
    };
    input.onchange = () => {
      onChange();
      if (key === 'sfxVolume') play('choice'); // 들어 보기
    };
    const head = el('span', 'sound-head');
    head.append(el('span', '', label), value);
    row.append(head, input);
    return row;
  };
  const mute = el('button', 'btn sound-mute');
  mute.onclick = () => {
    settings.sound = !settings.sound;
    sync();
    onChange();
  };
  panel.append(slider(UI.music, 'musicVolume'), slider(UI.sfx, 'sfxVolume'), mute);
  wrap.append(btn, panel);

  function sync() {
    setVolumes(settings);
    mute.textContent = settings.sound ? UI.mute : UI.unmute;
    btn.setAttribute('aria-pressed', String(settings.sound && (settings.musicVolume > 0 || settings.sfxVolume > 0)));
  }
  const outside = (e: Event) => {
    if (!wrap.contains(e.target as Node)) toggle(false);
  };
  function toggle(open = panel.hidden) {
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    if (open) document.addEventListener('pointerdown', outside);
    else document.removeEventListener('pointerdown', outside);
  }
  btn.onclick = () => {
    startMusic();
    toggle();
  };
  panel.onkeydown = (e) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      toggle(false);
      btn.focus();
    }
  };
  sync();
  return wrap;
}
