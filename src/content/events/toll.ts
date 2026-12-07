// 치른 대가에 따라 일어나는 일들. 50(가장 아끼는 것)과 100(정산) 사이에도 대가는 삶에 자국을 남긴다.
//   거의 치르지 않음 → 처음 금이 감 → 50 직전의 경고 → 텅 비어 가는 사람 → 마지막 흥정 → 정산 직전
// 몇몇 선택은 다른 것을 내주고 대가를 덜어 낸다 (toll 음수).
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const toll: EventDef[] = [
  {
    id: 'tl_untouched',
    stage: ['midlife', 'elder'],
    when: { tollMax: 30 },
    weight: 20,
    text: '{contractor:이} 장부를 넘기다 멈췄다. "이상하군. 이 나이가 되도록 너는 생각보다 적게 냈다." 그것은 {name:을} 오래 바라보았다. 칭찬인지 불만인지 알 수 없는 얼굴이었다.',
    choices: [
      { text: '"그게 계약을 지키는 법이다"', effects: { traits: { cold: 3, suspicion: 3 }, dominance: 6, affinity: -4 }, result: '"그래. 그렇다면 남은 날이 길겠군." 그것은 장부를 덮었다. 덮는 소리가 평소보다 컸다.' },
      { text: '작은 것 하나를 먼저 내준다', hint: HINT, effects: { traits: { devotion: 4, compassion: 2 }, affinity: 8, toll: 4, lose: '첫눈 냄새' }, result: '그해 겨울, {name:은} 첫눈 냄새를 맡지 못했다. {contractor:은} 그 냄새를 아주 소중하게 다루었다.' },
    ],
  },
  {
    id: 'tl_first_cracks',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { tollMin: 18, tollMax: 40 },
    weight: 22,
    text: '사소한 것부터 빠져나갔다. 자주 가던 골목의 이름, 어머니가 쓰던 향, 아침마다 듣던 종소리의 높이. 하나하나는 없어도 사는 데 지장이 없었다. 다만 {name:은} 요즘 자꾸 무언가를 잊은 사람처럼 문 앞에서 멈춰 섰다.',
    choices: [
      { text: '잊기 전에 모든 것을 적어 둔다', hint: HINT, effects: { traits: { devotion: 5, suspicion: 2 } }, result: '공책이 세 권으로 늘었다. 가끔은 공책을 읽어도 그게 누구의 이야기인지 몰랐다. 그래도 적었다.' },
      { text: '빠져나간 것은 셈하지 않는다', effects: { traits: { cold: 5, compassion: -2 } }, result: '없어진 것을 세지 않기로 하자, 마음이 가벼워졌다. 그 가벼움이 무엇을 뜻하는지는 생각하지 않았다.' },
      { text: '{contractor:에게} 얼마나 남았는지 묻는다', effects: { traits: { suspicion: 4 }, affinity: 4 }, result: '"충분히." 그것은 장부의 한 줄을 손톱으로 짚었다. 그 줄은 생각보다 아래에 있었다.' },
    ],
  },
  {
    id: 'tl_ledger_glimpse',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { tollMin: 34, tollMax: 49, notFlags: ['treasure_lost', 'treasure_guarded'] },
    weight: 26,
    text: '꿈속에서 {contractor:의} 장부를 보았다. 붉은 선이 한 줄 그어져 있었고, 그 옆에 {treasure:이} 적혀 있었다. 그동안 치른 대가를 적은 잉크가 거의 그 선에 닿아 있었다.\n\n깨어났을 때 베개가 젖어 있었다.',
    choices: [
      { text: '다른 것을 먼저 내주고 시간을 번다', effects: { traits: { cold: 4, devotion: 3 }, toll: -6, lose: '젊은 날의 얼굴 몇 개' }, result: '"좋다. 이자는 나중에 받지." 젊은 날 함께 웃던 얼굴 몇이 기억에서 지워졌다. 붉은 선은 조금 멀어졌다.' },
      { text: '{treasure:과} 남은 날을 함께 보낸다', hint: HINT, effects: { traits: { compassion: 5, devotion: 3, ambition: -3 }, affinity: 4 }, result: '빼앗길 것을 알고 나니, 하루하루가 이상하게 선명했다. {name:은} 그것을 끝까지 눈에 담아 두기로 했다.' },
      { text: '장부를 찢으려 손을 뻗는다', effects: { traits: { impulse: 6, suspicion: 2 }, affinity: -8, dominance: 6 }, result: '꿈속의 장부는 찢어지지 않았다. 대신 {contractor:이} 처음으로 {name:을} 경계하는 눈으로 보았다.' },
    ],
  },
  {
    id: 'tl_hollow',
    stage: ['youngAdult', 'midlife', 'elder'],
    when: { tollMin: 55, tollMax: 78 },
    weight: 22,
    text: '사람들이 {name:을} 보는 눈이 달라졌다. 웃을 때 눈이 따라 웃지 않는다고 했다. 오래 알던 이가 조심스럽게 물었다. "너, 요즘 무엇을 내주고 있는 거야?"',
    choices: [
      { text: '솔직하게 털어놓는다', hint: HINT, effects: { traits: { compassion: 4, suspicion: -3 } }, result: '그는 아무 말 없이 {name}의 손을 잡았다. 그 손의 온기를, {name:은} 반쯤만 느낄 수 있었다. 반쯤이라도 다행이었다.' },
      { text: '"아무것도"라고 웃는다', effects: { traits: { cold: 4, suspicion: 3 }, affinity: 3 }, result: '웃는 얼굴은 완벽했다. 그래서 더 무서웠다고, 그는 나중에 다른 사람에게 말했다.' },
      { text: '그 사람을 멀리한다', effects: { traits: { cold: 5, devotion: -3 }, toll: -3, lose: '오랜 벗의 목소리' }, result: '멀어지는 것도 대가였다. {contractor:은} 그 벗의 목소리를 받아 들고, 장부에서 한 줄을 지웠다.' },
    ],
  },
  {
    id: 'tl_bargain',
    stage: ['midlife', 'elder'],
    when: { tollMin: 72, tollMax: 92 },
    weight: 24,
    text: '{contractor:이} 먼저 흥정을 걸어 왔다. 처음 있는 일이었다. "장부가 얼마 남지 않았다. 원한다면 다른 것으로 갚아도 좋다. 네 신분이나, 네가 아직 기억하는 것들로."',
    choices: [
      { text: '신분으로 갚는다', effects: { traits: { ambition: -5, devotion: 2 }, rank: -2, toll: -12 }, result: '다음 날 {family}의 장부에서 {name}의 자리가 지워졌다. 계단 두 칸을 내려갔다. 장부의 잉크는 한참 물러났다.' },
      { text: '기억으로 갚는다', effects: { traits: { cold: 4 }, toll: -10, lose: '어린 시절 전부' }, result: '어린 시절이 통째로 사라졌다. 어디서 태어났는지는 알았지만, 그곳의 냄새는 몰랐다. {contractor:은} 만족스러워했다.' },
      { text: '흥정하지 않는다', hint: HINT, effects: { traits: { devotion: 4, impulse: 2 }, dominance: 8, affinity: -4 }, result: '"남은 것은 남은 대로 쓰겠다." {contractor:은} 한참 침묵하다가, 장부를 조용히 덮었다.' },
    ],
  },
  {
    id: 'tl_last_pages',
    stage: ['midlife', 'elder'],
    when: { tollMin: 88 },
    weight: 30,
    text: '장부의 마지막 장이 보였다. {name:은} 그것을 알았다. 계단을 오를 때마다 숨이 조금씩 모자랐고, 꿈은 더 이상 색이 없었다. {contractor:은} 요즘 이상하리만치 조용했다.',
    choices: [
      { text: '남길 편지를 쓴다', hint: HINT, effects: { traits: { devotion: 5, compassion: 3 } }, result: '편지는 짧았다. 대부분의 이름이 이미 떠오르지 않았기 때문이다. 그래도 떠오르는 이름마다 한 줄씩 적었다.' },
      { text: '마지막까지 셈을 맞춘다', effects: { traits: { cold: 4, ambition: 3 } }, result: '빚을 갚고, 받을 것을 받고, 남은 재산을 나누었다. 장부는 이제 {contractor:의} 것 하나만 남았다.' },
      { text: '{contractor:에게} 처음 만난 날을 묻는다', effects: { traits: { devotion: 3 }, affinity: 8 }, result: '"너는 울지 않았다." 그것이 말했다. "태어난 아이가 울지 않는 건 처음 봤지. 그래서 너로 정했다."' },
    ],
  },
];
