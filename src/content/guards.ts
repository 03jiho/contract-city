// 마지막 한마디: "지키기" 장면.
// 큰 대가가 걷히는 순간(가장 아끼는 것, 때 이른 죽음)에 마지막 한마디가 남아 있으면 이 장면이 끼어든다.
// "가져가지 마라"는 반드시 지켜진다. 다만 계약체는 말을 비틀 수 있다(lastWord.twisted).
// 쓰지 않고 남긴 한마디는 정산의 날 협상 카드가 된다(endings.ts의 지배·해약 조건).
// 이름이 지워지는 순간은 이벤트 x_name_erased가 같은 역할을 한다.
import type { EventDef } from '../engine/types';

export const GUARD_EVENTS: EventDef[] = [
  {
    id: 'g_treasure',
    stage: [],
    text:
      '{contractor:이} 마침내 손을 뻗었다. 가장 아끼는 것부터 걷힌다는 말은 거짓이 아니었다.\n\n' +
      '그 손끝이 {treasure}에 닿기 직전이었다.',
    choices: [
      {
        text: '받아들인다',
        effects: { lose: '{treasure}', flags: ['treasure_lost'] },
        result: '{contractor:은} 천천히, 정중하게 가져갔다. 빈자리는 생각보다 조용했다.',
      },
      {
        text: '명령한다. "그것만은 가져가지 마라."',
        effects: { flags: ['treasure_guarded'], dominance: 10 },
        result: '{contractor:은} 손을 거두었다. 처음으로, {name}의 말에 멈춘 것이다.',
        lastWord: {
          twisted: { flags: ['treasure_guarded'], lose: '{treasure:을} 아끼던 마음' },
          twistedResult: '{contractor:은} 명령대로 손을 거두었다. {treasure:은} 그대로 남았다. 다만 그것을 왜 그토록 아꼈는지, 더는 기억나지 않았다.',
          byKind: {
            demon: {
              twisted: { flags: ['treasure_guarded'], lose: '{treasure:이} {name:을} 아끼던 마음' },
              twistedResult: '악마는 {treasure:을} 건드리지 않았다. 대신 {treasure:이} {name:을} 아끼던 마음을 가져갔다. 명령에는 그쪽 이야기가 없었으니까.',
            },
            wraith: {
              twisted: { flags: ['treasure_guarded'], lose: '{treasure:과} 함께할 남은 해들', toll: 6 },
              twistedResult: '망령은 {treasure:을} 놓아주었다. 대신 그것과 함께할 수 있었던 남은 해들을 가져갔다. 곁에 있되, 오래 있지는 못할 것이다.',
            },
            spirit: {
              twisted: { flags: ['treasure_guarded'], lose: '{treasure}의 목소리를 듣는 귀' },
              twistedResult: '정령은 {treasure:을} 남겨 두었다. 다만 그날부터 {treasure}의 목소리가 들리지 않았다. 바로 곁에 있는데도.',
            },
            godRemnant: {
              twisted: { flags: ['treasure_guarded'], lose: '{treasure:을} 스스로 지킬 자유', dominance: -12 },
              twistedResult: '신의 잔재는 {treasure:을} 지켜 주었다. 그러나 이제 그것을 지키는 것은 {name}의 뜻이 아니라 신의 뜻이다. 신은 언제든 마음을 바꿀 수 있다.',
            },
            hungry: {
              twisted: { flags: ['treasure_guarded'], lose: '이름 모를 무언가', toll: 6 },
              twistedResult: '굶주린 것은 {treasure:을} 먹지 않았다. 그 옆에 있던 것을 먹었다. 무엇이었는지는 끝내 아무도 알아내지 못했다.',
            },
          },
        },
      },
    ],
  },
  {
    id: 'g_death',
    stage: [],
    text:
      '대가가 수명을 따라잡았다. {contractor:이} 장부의 마지막 칸을 펼쳤다.\n\n' +
      '"조금 이르지만, 정산하지."',
    choices: [
      {
        text: '받아들인다',
        effects: { death: true },
      },
      {
        text: '명령한다. "아직은 아니다."',
        effects: { toll: -30, dominance: 10 },
        result: '{contractor:은} 장부를 덮었다. "빌려주지. 이자는 나중에 받겠다."',
        lastWord: {
          twisted: { toll: -20, lose: '거울 속 자기 얼굴' },
          twistedResult: '장부는 덮였다. 다음 날 아침, 거울 속에는 {contractor}의 얼굴이 있었다. 살아 있는 것은 맞았다.',
          byKind: {
            demon: {
              twisted: { toll: -20, lose: '다음 생의 첫 숨' },
              twistedResult: '악마는 장부를 덮었다. 다음 장에 이자가 적혔다. 다음 생에 태어날 아이가 첫 숨으로 갚아야 할 몫이었다.',
            },
            wraith: {
              twisted: { toll: -20, lose: '사랑하는 이들의 기억 속 자신' },
              twistedResult: '망령은 시간을 빌려주었다. 그 시간은 {name:이} 사랑한 이들의 기억에서 떼어 온 것이었다. 이제 아무도 {name}의 젊은 날을 기억하지 못한다.',
            },
            spirit: {
              twisted: { toll: -20, lose: '두 다리의 감각' },
              twistedResult: '살았다. 다만 바람이 두 다리를 가져갔다. 정령은 그게 무슨 문제냐는 듯 고개를 갸웃했다.',
            },
            godRemnant: {
              twisted: { toll: -20, dominance: -20, lose: '스스로 죽을 권리' },
              twistedResult: '기적이 일어났다. 심장이 다시 뛰었다. 그날부터 {name:이} 언제 죽을지는 신의 잔재가 정한다.',
            },
            hungry: {
              twisted: { toll: -20, lose: '그림자의 절반' },
              twistedResult: '굶주린 것이 그림자 절반을 뜯어 먹고는, 만족스럽게 장부를 덮었다.',
            },
          },
        },
      },
    ],
  },
];
