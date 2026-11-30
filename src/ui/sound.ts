// 효과음: 파일 없이 Web Audio로 합성한다. 설정의 "소리"로 끈다.
// 브라우저 정책상 첫 클릭 이후에만 소리가 난다.
type Cue = 'choice' | 'oath' | 'glory' | 'dread' | 'mystery' | 'end';

let enabled = true;
let ctx: AudioContext | null = null;

export function setSoundEnabled(on: boolean) {
  enabled = on;
}

function audio(): AudioContext | null {
  if (!enabled) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null; // 오디오를 못 쓰는 환경
  }
}

function tone(a: AudioContext, freq: number, start: number, dur: number, type: OscillatorType, gain: number, glideTo?: number) {
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, a.currentTime + start);
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, a.currentTime + start + dur);
  g.gain.setValueAtTime(0.0001, a.currentTime + start);
  g.gain.exponentialRampToValueAtTime(gain, a.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + start + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + start);
  o.stop(a.currentTime + start + dur + 0.05);
}

function noise(a: AudioContext, start: number, dur: number, gain: number, lowpass: number) {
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
  src.connect(f).connect(g).connect(a.destination);
  src.start(a.currentTime + start);
}

export function play(cue: Cue) {
  const a = audio();
  if (!a) return;
  switch (cue) {
    case 'choice':
      tone(a, 660, 0, 0.08, 'triangle', 0.05);
      break;
    case 'oath': // 낮게 깔리는 울림 + 타는 소리
      tone(a, 55, 0, 2.4, 'sawtooth', 0.12, 40);
      tone(a, 110, 0.9, 1.6, 'sine', 0.08);
      noise(a, 0.9, 1.4, 0.18, 1800);
      break;
    case 'glory': // 올라가는 종소리
      [523, 659, 784, 1047, 1319].forEach((f, i) => tone(a, f, i * 0.12, 1.6, 'sine', 0.07));
      break;
    case 'dread': // 쿵 + 금 가는 소리
      tone(a, 70, 0, 1.6, 'sine', 0.35, 30);
      noise(a, 0, 0.9, 0.35, 600);
      tone(a, 233, 0.25, 1.2, 'sawtooth', 0.04, 220);
      break;
    case 'mystery':
      tone(a, 392, 0, 2.2, 'sine', 0.06);
      tone(a, 466, 0.4, 2.0, 'sine', 0.05);
      tone(a, 587, 0.8, 1.8, 'triangle', 0.04);
      break;
    case 'end':
      tone(a, 196, 0, 3, 'sine', 0.1);
      tone(a, 294, 0.3, 2.6, 'sine', 0.06);
      break;
  }
}
