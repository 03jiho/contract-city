// 실마리: 지난 생이 끝날 때 아직 닿지 못한 결말 하나를 골라(ui/storage.ts) 다음 생에 thread_<결말> 플래그로 넘긴다.
// 장년기에 그 결말의 꿈을 한 번 꾸고, 받아들이면 그 길의 문턱 하나를 넘겨 준다. 나머지 조건은 여전히 스스로 채워야 한다.
import type { EndingId, EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

/** 실마리로 이어질 수 있는 결말 (정산의 날에 고를 수 있는 것만) */
export const THREAD_ENDINGS: EndingId[] = ['quiet', 'inheritance', 'fusion', 'severance', 'exile', 'wellking', 'throne', 'dominion'];

const DREAM = '서른 해 넘게 잊고 있던 꿈이 다시 찾아왔다. 지난 생의 끝자락이었다.\n\n';
const th = (id: EndingId, when: EventDef['when'], scene: string, choices: EventDef['choices']): EventDef => ({
  id: `th_${id}`,
  stage: 'midlife',
  forced: true,
  when: { ...when, flags: [...(when?.flags ?? []), `thread_${id}`], ageMin: 38 },
  text: DREAM + scene,
  choices,
});

export const threads: EventDef[] = [
  th('quiet', {}, '꿈속의 {pastName:은} 장부를 덮고, 누군가의 손을 잡은 채 창가에서 조용히 눈을 감았다. 정산관은 끝내 그 집 문을 두드리지 않았다.\n\n깨어 보니 {contractor:이} 머리맡에 앉아 있었다. "그 끝이 탐나나?"', [
    { text: '"대가를 덜 치르는 법을 알려 줘."', hint: HINT, effects: { traits: { compassion: 3 }, toll: -12 }, result: '{contractor:은} 장부의 몇 줄을 손톱으로 긁어 지웠다. "곁에 사람을 두고, 더는 함부로 치르지 마라. 그러면 그 창가가 네 것이 될지도 모르지."' },
    { text: '꿈은 꿈일 뿐이다', effects: { traits: { cold: 3 } }, result: '{name:은} 돌아누웠다. 창가의 그 얼굴은 한동안 잊히지 않았다.' },
  ]),
  th('inheritance', {}, '꿈속의 {pastName:은} 숨을 거두며 아이의 손을 잡았다. 그림자 하나가 늙은 손에서 작은 손으로 건너갔다. 아이는 울지 않았다. 그림자가 대신 울었다.', [
    { text: '골목의 고아 하나를 거둔다', when: { notFlags: ['has_heir'] }, hint: HINT, effects: { traits: { devotion: 5, compassion: 3 }, flags: ['has_heir'] }, result: '아이는 처음 며칠 밥만 먹고 말이 없었다. 열흘째 되던 밤, 아이의 그림자가 {contractor}의 그림자 쪽으로 슬그머니 기울었다.' },
    { text: '아이에게 {contractor} 이야기를 처음으로 들려준다', when: { flags: ['has_heir'] }, hint: HINT, effects: { traits: { devotion: 5, compassion: 3 } }, result: '아이는 무서워하지 않았다. 오히려 그림자에게 이름이 있냐고 물었다. {contractor:은} 대답 대신 아이의 발치에 오래 머물렀다.' },
    { text: '물려줄 것은 없다고 생각한다', effects: { traits: { cold: 3, ambition: 2 } }, result: '그림자는 주인과 함께 끝나는 법이다. {name:은} 그렇게 믿기로 했다.' },
  ]),
  th('fusion', {}, '꿈속에서는 {pastName}의 그림자와 몸의 경계가 없었다. 어디까지가 사람이고 어디부터가 그것인지, 둘 다 더는 묻지 않았다.', [
    { text: '{contractor}에게 더 가까이 다가간다', hint: HINT, effects: { traits: { devotion: 4 }, affinity: 15, toll: 6 }, result: '그날부터 {name:은} {contractor}의 꿈을 꾸기 시작했다. 그것도 {name}의 꿈을 꾸는 듯했다. 아침마다 서로 무엇을 보았는지 묻지 않아도 알았다.' },
    { text: '거리를 둔다', effects: { traits: { suspicion: 4 }, dominance: 4 }, result: '{contractor:은} 한 걸음 물러섰다. 섭섭한 기색은 없었다. 언젠가는 올 거라는 듯한 얼굴이었다.' },
  ]),
  th('severance', {}, '꿈속의 {pastName:은} 손목에 감긴 실 한 가닥을 끊었다. 그림자가 떨어져 나가는 소리가 났다. 종이가 찢어지는 소리와 닮아 있었다.', [
    { text: '해방회의 실을 찾아 나선다', hint: HINT, effects: { traits: { suspicion: 6 }, flags: ['faction_severance'] }, result: '우물 근처 지하실에서 한 노파가 실을 감아 주었다. "끊으려면 정산의 날까지 혈서 한 줄은 아껴 둬야 해. 그리고 끝까지 의심해야 하고."' },
    { text: '그것을 끊는 꿈은 잊는다', effects: { traits: { devotion: 4 }, affinity: 4 }, result: '{contractor:은} 아무것도 묻지 않았다. 다만 그날 밤에는 평소보다 가까이 누웠다.' },
  ]),
  th('exile', {}, '꿈속의 {pastName:은} 국경의 강을 건넜다. 건너편 아르벤에는 그림자가 하나뿐인 사람들이 살고 있었다. 아무도 장부를 들고 다니지 않았다.', [
    { text: '아르벤 상인을 찾아간다', hint: HINT, effects: { traits: { suspicion: 3, impulse: 3 }, flags: ['arven_contact'] }, result: '부둣가 창고에서 아르벤 상인이 {name:을} 오래 살폈다. "강을 건너고 싶은 눈이군. 때가 되면 배는 있소."' },
    { text: '하이델에 남는다', effects: { traits: { devotion: 4 } }, result: '이 도시에서 태어나, 이 도시에서 끝난다. {name:은} 그게 자기 몫이라고 생각했다.' },
  ]),
  th('wellking', { rankMax: 5 }, '꿈속의 {pastName:은} 골목 한가운데 서 있었다. 사람들이 왕관 대신 그 사람의 이름을 불렀다. 우물의 계단마다 그 이름이 새겨져 있었다.', [
    { text: '골목의 빚 장부를 모아 불태운다', hint: HINT, effects: { traits: { compassion: 5, impulse: 3 }, toll: 6, flags: ['hometown_hero'] }, result: '불길은 밤새 탔다. 다음 날 아침, 골목 사람들이 {name}의 집 앞에 빵을 두고 갔다. 아무도 말은 하지 않았다.' },
    { text: '남의 빚까지 질 수는 없다', effects: { traits: { cold: 3 } }, result: '골목은 여전히 장부에 묶여 있었다. {name:은} 그 앞을 빠르게 지나다녔다.' },
  ]),
  th('throne', {}, '꿈속의 {pastName:은} 금빛 계단 꼭대기에 앉아 있었다. 발아래 하이델 전체가 장부 한 장처럼 펼쳐져 있었다.', [
    { text: '계단을 오르기로 한다', hint: HINT, effects: { traits: { ambition: 6 }, rank: 1, flags: ['throne_claim'] }, result: '{contractor:이} 낮게 웃었다. "꼭대기 가까이 가야 한다. 거기까지 가면, 그 의자가 너를 알아볼 거다."' },
    { text: '꼭대기는 춥다', effects: { traits: { compassion: 3, ambition: -3 } }, result: '{name:은} 계단 아래에서 사는 쪽을 택했다. 그 선택이 얼마나 드문지는 나중에야 알았다.' },
  ]),
  th('dominion', {}, '꿈속의 {pastName:은} 혈서를 한 줄도 쓰지 않았다. 세 줄을 끝까지 쥔 손 앞에서, 그림자가 처음으로 무릎을 꿇었다.', [
    { text: '고삐를 당긴다', hint: HINT, effects: { traits: { cold: 4 }, dominance: 20 }, result: '{contractor:이} 움찔했다. 아주 짧은 순간이었다. {name:은} 그 순간을 놓치지 않았다.' },
    { text: '그것을 꿇리고 싶지는 않다', effects: { traits: { compassion: 4 }, affinity: 6 }, result: '{contractor:은} 한참 {name:을} 바라보았다. 고맙다는 말은 장부에 없는 말이었다.' },
  ]),
];
