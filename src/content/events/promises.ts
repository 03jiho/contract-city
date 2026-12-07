// 계약체가 감정식 날 한 약속(voices.ts의 ap_low)을 정말로 지키는 사건들.
//   최하·하등급을 받은 생에서만 열린다. 등급을 올리는 선택은 어긋날 수 있고(risk), 성공해도 그 값은 정해진 나이에 반드시 돌아온다(forced).
//   도플갱어: 남의 얼굴과 등급을 빼앗는다 → 진짜 주인이 찾아온다
//   아누비스: 장부의 등급란을 고쳐 쓴다 → 감찰관이 대조하러 온다
//   아귀: 먹여서 키운다 → 망령을 삼키면 한 번 더 자란다 → 커진 만큼 더 배고프다
//   악마: 맞수의 재능을 훔치거나 영혼 한 조각을 판다 → 맞수가 돌아오거나, 이자를 받으러 온다
//   베히모스: 짐승을 다 깨운다 → 다시 잠들지 않고 날뛰거나, 잠을 먹인 대가로 이성을 달라고 한다
//   망령: 죽은 계약자의 기억을 입히거나 수명을 받는다 → 기억이 나를 덮거나, 불어난 수명을 받으러 온다
//   정령: 감정석에 숨거나 몸을 빌린다 → 도시의 감정이 엉망이 되거나, 아픔 없는 몸이 망가진다
//   신의 잔재: 맹세하거나 기적을 보인다 → 맹세한 길을 받으러 오거나, 모여든 신도가 짐이 된다
//   세이렌: 감정관에게 노래를 들려준다 → 노래에 홀린 자가 무너지거나, 남은 목소리를 달라고 한다
import type { EventDef } from '../../engine/types';

const LOW = { flags: ['appraised'], gradeMax: 2 };

export const promises: EventDef[] = [
  // ── 도플갱어: "얼굴은 다른 사람 걸로 바꾸면 돼. 등급도."
  {
    id: 'pr_mirror_face',
    stage: 'youth',
    weight: 60,
    forced: true,
    when: { ageMin: 15, ...LOW, kind: ['mirror'], notFlags: ['borrowed_face', 'borrowed_grade'] },
    text:
      '감정식 동기 중에 상등급을 받은 아이가 있었다. 금빛 회랑에서 내려온 아이였다. {contractor:은} 그 아이의 뒤통수를 한참 바라보다 속삭였다. "약속했지. 얼굴이랑 등급, 바꿔 줄게."\n\n' +
      '그 아이의 그림자가 어느새 {name}의 발치까지 길게 뻗어 와 있었다.',
    choices: [
      {
        text: '얼굴째 바꾼다',
        effects: { grade: 2, toll: 12, affinity: 8, traits: { cold: 5, suspicion: 3, compassion: -3 }, lose: '원래의 얼굴', flags: ['borrowed_face'] },
        risk: { chance: 0.28, effects: { toll: 14, affinity: -4, traits: { suspicion: 5, cold: 3 }, lose: '원래의 얼굴', flags: ['half_face'] }, result: '얼굴은 반쯤만 바뀌었다. 거울 속 한쪽 눈은 그 아이의 것, 다른 쪽은 {name}의 것이었다. 장부의 등급란은 그대로였다. 그 아이도, {name:도} 다시는 원래 얼굴로 돌아가지 못했다.' },
        result: '다음 날 아침, 거울 속의 얼굴이 낯설었다. 계약소 장부의 등급란도 바뀌어 있었다. 그 아이는 그날부터 학교에 나오지 않았다. 아무도 그 아이의 이름을 기억하지 못했다.',
      },
      {
        text: '등급만 바꾼다',
        effects: { grade: 1, toll: 6, affinity: 4, traits: { suspicion: 4, ambition: 3 }, flags: ['borrowed_grade'] },
        risk: { chance: 0.2, effects: { rank: -1, toll: 4, traits: { suspicion: 4 } }, result: '다시 쓴 기록 한 장이 서기의 눈에 걸렸다. 등급은 그대로였고, {name}의 이름 옆에 붉은 점 하나가 찍혔다. 그해 계약소의 일감이 끊겼다.' },
        result: '얼굴은 그대로 두었다. 대신 그 아이의 감정 기록 한 장이 {name}의 이름으로 다시 쓰였다. 그 아이는 이듬해 재감정을 받았고, 한 단계 낮게 나왔다.',
      },
      {
        text: '거절한다',
        effects: { affinity: -5, traits: { compassion: 4, devotion: 2 } },
        result: '{contractor:은} 어깨를 으쓱했다. "아쉽네. 그 얼굴, 너한테 잘 어울렸을 텐데."',
      },
    ],
  },
  {
    id: 'pr_mirror_owner',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 24, kind: ['mirror'], any: [{ flags: ['borrowed_face'] }, { flags: ['borrowed_grade'] }] },
    text:
      '골목에서 누군가 {name:을} 불러 세웠다. 몇 해 만이었지만 단번에 알아보았다. 감정식 날 상등급을 받았던, 금빛 회랑의 그 아이였다. 이제는 낡은 옷에 낮은 등급의 표식을 달고 있었다.\n\n' +
      '"네가 가져간 거, 내 거야." 그가 말했다. "전부."',
    choices: [
      {
        text: '돌려준다',
        when: { flags: ['borrowed_face'] },
        effects: { grade: -2, affinity: -6, traits: { compassion: 6, devotion: 3 }, regain: '원래의 얼굴', unflags: ['borrowed_face'], flags: ['face_returned'] },
        result: '{contractor:이} 얼굴을 원래대로 돌려놓았다. 장부의 등급란도 다시 낮아졌다. 그가 처음으로 웃었다. 그 웃음은 {name}의 것과 조금도 닮지 않았다.',
      },
      {
        text: '돌려준다',
        when: { flags: ['borrowed_grade'] },
        effects: { grade: -1, affinity: -4, traits: { compassion: 5, devotion: 2 }, unflags: ['borrowed_grade'], flags: ['face_returned'] },
        result: '감정 기록 한 장이 다시 그의 이름으로 돌아갔다. 그는 고맙다는 말 대신, 오래 {name:을} 바라보다 떠났다.',
      },
      {
        text: '모른 척한다',
        effects: { toll: 6, traits: { cold: 4, suspicion: 4 }, flags: ['face_hunted'] },
        result: '"사람 잘못 보셨습니다." 그는 오래 {name:을} 바라보다 돌아섰다. 그날 이후 {name}의 그림자 곁에, 가끔 낯선 그림자 하나가 나란히 서 있었다.',
      },
      {
        text: '그의 얼굴마저 가져간다',
        when: { affinityMin: 50 },
        effects: { toll: 14, affinity: 10, traits: { cold: 8, compassion: -6 }, flags: ['face_taken_twice'] },
        risk: { chance: 0.24, effects: { grade: -2, toll: 16, affinity: -6, traits: { cold: 4, suspicion: 4 }, lose: '선명한 얼굴', unflags: ['borrowed_face', 'borrowed_grade'] }, result: '그가 먼저 손을 뻗었다. {contractor}의 웃음이 멈췄다. 빌린 것이 전부 벗겨져 그에게 돌아갔다. 그 자리에 남은 {name}의 얼굴은, 누구의 것이라 하기 어려울 만큼 흐릿했다.' },
        result: '{contractor:이} 웃었다. 이번에는 빨랐다. 골목에는 얼굴이 없는 사람 하나가 남았다. 아무도 그를 알아보지 못했다. 그 자신조차.',
      },
    ],
  },

  // ── 아누비스: "평가액이 낮군. 장부는 나중에 고쳐 쓰면 된다."
  {
    id: 'pr_ledger_rewrite',
    stage: 'youth',
    weight: 60,
    forced: true,
    when: { ageMin: 15, ...LOW, kind: ['ledger'], notFlags: ['ledger_forged'] },
    text:
      '한밤의 계약소. {contractor:은} {name:을} 서고 깊숙이 데려가 감정 장부를 펼쳤다. {name}의 이름 옆에 적힌 등급이 촛불 아래에서 흔들렸다.\n\n' +
      '"말했지. 장부는 고쳐 쓰면 된다고." 그것이 먹물 묻은 깃펜을 내밀었다. "단, 고친 줄은 언젠가 다시 읽힌다."',
    choices: [
      {
        text: '한 단계 고쳐 쓴다',
        effects: { grade: 1, toll: 5, traits: { ambition: 4, suspicion: 3 }, flags: ['ledger_forged'] },
        risk: { chance: 0.2, effects: { rank: -1, toll: 4, traits: { suspicion: 3 } }, result: '깃펜 끝에서 먹이 번졌다. 고친 줄은 누가 봐도 고친 줄이었다. 다음 날 서기가 그 장을 찢어 새로 썼다. 등급은 그대로였고, {name}의 이름 옆에는 감찰 표시가 붙었다.' },
        result: '획 몇 개였다. 다음 날부터 계약소 서기들이 {name:을} 조금 다르게 불렀다.',
      },
      {
        text: '두 단계 고쳐 쓴다',
        effects: { grade: 2, toll: 10, traits: { ambition: 6, cold: 3 }, flags: ['ledger_forged', 'ledger_forged_deep'] },
        risk: { chance: 0.32, effects: { toll: 12, traits: { ambition: 3, suspicion: 4 }, lose: '이름의 첫 글자' }, result: '두 번째 획을 긋는 순간, 장부가 깃펜을 밀어냈다. 먹이 {name}의 이름 위로 쏟아졌다. 등급란은 그대로였다. 그날 이후 계약소 어느 장부에도 {name}의 이름 첫 글자는 제대로 적히지 않았다.' },
        result: '깃펜이 종이를 긁는 소리가 유난히 길었다. {contractor:은} 고친 줄 옆에 아주 작은 표시를 남겼다. 무슨 뜻인지는 말해 주지 않았다.',
      },
      {
        text: '그대로 둔다',
        effects: { affinity: 4, traits: { devotion: 3, compassion: 2 } },
        result: '"정직한 장부로군." {contractor:이} 장부를 덮었다. "그것도 하나의 값이다. 적어 두지."',
      },
    ],
  },
  {
    id: 'pr_ledger_audit',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 27, kind: ['ledger'], flags: ['ledger_forged'] },
    text:
      '계약소에 감찰관이 왔다. 십 년마다 장부를 대조하는 자들이었다. 감찰관의 손가락이 {name}의 이름 위에서 멈추었다. 먹의 색이 미세하게 달랐다.\n\n' +
      '"이 줄, 누가 썼지?"',
    choices: [
      {
        text: '자백한다',
        when: { notFlags: ['ledger_forged_deep'] },
        effects: { grade: -1, rank: -1, traits: { devotion: 4, compassion: 2 }, unflags: ['ledger_forged'] },
        result: '등급란은 원래대로 돌아갔고, 벌금으로 반년 치 품삯을 냈다. 감찰관은 장부를 덮으며 말했다. "정직하게 적힌 숫자가 제일 오래간다."',
      },
      {
        text: '자백한다',
        when: { flags: ['ledger_forged_deep'] },
        effects: { grade: -2, rank: -1, traits: { devotion: 4, compassion: 2 }, unflags: ['ledger_forged', 'ledger_forged_deep'] },
        result: '두 단계를 고친 줄은 벌금으로 끝나지 않았다. 등급란이 원래대로 돌아갔고, 계약소 문 앞에 {name}의 이름이 한 달 동안 붙어 있었다.',
      },
      {
        text: '감찰관의 장부를 고쳐 쓰게 한다',
        effects: { toll: 8, affinity: 6, traits: { cold: 5, suspicion: 3 }, flags: ['auditor_rewritten'] },
        risk: { chance: 0.28, effects: { grade: -2, rank: -1, toll: 6, affinity: -4, traits: { suspicion: 5 }, unflags: ['ledger_forged', 'ledger_forged_deep'] }, result: '감찰관의 장부는 고쳐지지 않았다. 감찰관의 계약체가 먼저 깨어 있었다. 고친 줄은 원래대로 돌아갔고, 감찰관은 {name}의 이름 위에 붉은 줄을 그었다. 자백했을 때보다 값이 비쌌다.' },
        result: '그날 밤, 감찰관의 대조 기록에서 한 줄이 사라졌다. 다음 달 그 감찰관은 자기 집 주소를 기억하지 못해 계약소 앞을 오래 서성였다.',
      },
      {
        text: '"감찰관님 장부에도 틀린 줄이 있던데요."',
        when: { tierMin: { suspicion: 2 } },
        effects: { rank: 1, traits: { suspicion: 4, ambition: 3 }, flags: ['auditor_bargain'] },
        risk: { chance: 0.24, effects: { rank: -1, toll: 4, traits: { suspicion: 3 } }, result: '감찰관은 웃지 않았다. "협박인가." 그날 {name}의 장부는 세 번 대조되었다. 고친 줄은 들키지 않았지만, 승진 서류는 그 뒤로 오래 서랍 속에 있었다.' },
        result: '감찰관의 얼굴이 굳었다. 두 사람은 말없이 서로의 장부를 덮었다. 그날 이후 {name}의 승진 서류는 이상하리만치 빨리 통과되었다.',
      },
    ],
  },

  // ── 아귀: "…배고파서 그래. 나중엔 더 커질 거야."
  {
    id: 'pr_hungry_grow',
    stage: 'youngAdult',
    weight: 60,
    forced: true,
    when: { ageMin: 21, ...LOW, kind: ['hungry'], affinityMin: 40, notFlags: ['hungry_grown'] },
    text:
      '{contractor:이} 요즘 들어 자주 배고프다고 했다. 아침마다 {name}의 그림자 끝이 조금씩 갉아 먹혀 있었다.\n\n' +
      '"말했잖아. 나중엔 더 커질 거라고." 그것이 입맛을 다셨다. "조금만 더 먹으면 돼. 골목 끝에 버려진 그림자들이 있어."',
    choices: [
      {
        text: '버려진 그림자들을 먹인다',
        effects: { grade: 1, toll: 6, affinity: 8, traits: { cold: 4, ambition: 3 }, flags: ['hungry_grown'] },
        risk: { chance: 0.24, effects: { toll: 8, affinity: 2, traits: { cold: 3 } }, result: '버려진 그림자 하나가 목에 걸렸다. {contractor:은} 밤새 토하고 또 토했다. 재감정 통지는 오지 않았고, {name}의 그림자 끝에는 남의 그림자 조각이 얼룩처럼 남았다.' },
        result: '그날 밤 골목의 버려진 그림자들이 하나씩 사라졌다. 며칠 뒤 계약소를 지나는데 감정석이 혼자 덜컹거렸다. 재감정 통지가 왔다. 한 단계 높았다.',
      },
      {
        text: '내 몫을 떼어 준다',
        effects: { grade: 1, toll: 12, affinity: 12, traits: { devotion: 5 }, flags: ['hungry_grown'] },
        risk: { chance: 0.16, effects: { toll: 14, affinity: 10, traits: { devotion: 4 } }, result: '배부른 소리가 났다. 그런데 재감정 통지는 오지 않았다. 먹은 만큼 자라지 못한 것이다. {contractor:은} 미안한 얼굴로 {name}의 빈자리를 핥았다.' },
        result: '배부른 소리가 났다. 무엇을 내주었는지는 몇 달 뒤에야 알았다. 재감정 통지서에는 한 단계 높은 등급이 적혀 있었다.',
      },
      {
        text: '굶긴다',
        effects: { dominance: 10, affinity: -8, traits: { compassion: 3 } },
        result: '그것은 웅크린 채 밤새 이를 갈았다. "괜찮아. 기다릴 수 있어." 목소리가 조금 작아져 있었다.',
      },
    ],
  },
  {
    id: 'pr_hungry_full',
    stage: ['midlife', 'elder'],
    weight: 60,
    when: { kind: ['hungry'], flags: ['hungry_grown', 'devoured_contractor'], gradeMax: 4 },
    text:
      '감정관의 망령을 삼킨 뒤로, {contractor:은} 한동안 아무것도 먹지 않았다. 그리고 어느 아침, {name}의 그림자가 방 한쪽 벽을 다 덮고 있었다.\n\n' +
      '"봐. 다 컸어." 그날 오후, 계약소에서 다시 재감정 통지가 왔다.',
    effects: { grade: 1, affinity: 6, traits: { cold: 3 } },
  },
  // 커진 만큼 더 배고프다: 아귀를 키운 값
  {
    id: 'pr_hungry_hunger',
    stage: ['midlife', 'elder'],
    weight: 45,
    forced: true,
    when: { ageMin: 40, kind: ['hungry'], flags: ['hungry_grown'], notFlags: ['hungry_starved'] },
    text:
      '커진 만큼, 그것은 더 배고파졌다. 이제 버려진 그림자 몇 개로는 하룻밤도 버티지 못했다.\n\n' +
      '"{friend}의 그림자, 크고 따뜻해 보여." {contractor:이} 속삭였다. "한 입만. 정말 한 입만."',
    choices: [
      {
        text: '{friend}의 그림자를 내준다',
        effects: { toll: 8, affinity: 10, traits: { cold: 7, compassion: -6 }, lose: '소꿉친구의 그림자', flags: ['friend_shadow_eaten'] },
        risk: { chance: 0.24, effects: { toll: 8, affinity: -4, traits: { cold: 4 }, lose: '소꿉친구' }, result: '{friend}의 그림자는 생각보다 질겼다. 반쯤 뜯겨 나간 그림자를 끌어안고 {friend:이} 비명을 질렀다. 그리고 {name:을} 보았다. 그날 이후 {friend:은} {name}의 이름을 입에 올리지 않았다.' },
        result: '다음 날 {friend:은} 아침 햇빛 아래에서 이상하게 가벼워 보였다. 그림자가 없었다. 본인은 아직 모르는 것 같았다. {name:은} 그 사실을 끝내 말하지 않았다.',
      },
      {
        text: '내 것을 더 내준다',
        effects: { toll: 15, affinity: 8, traits: { devotion: 6 } },
        result: '이번에는 무엇을 잃었는지 바로 알았다. 거울 앞에서 오래 서 있었다. {contractor:은} 배부른 소리를 내며 잠들었다.',
      },
      {
        text: '굶긴다',
        effects: { grade: -1, affinity: -12, dominance: 12, traits: { compassion: 3 }, flags: ['hungry_starved'] },
        result: '그것은 며칠 밤을 울부짖다가, 조금씩 작아졌다. 다음 감정 대조에서 {name}의 등급은 한 단계 내려가 있었다. "…미안해. 배가 너무 고파서." 처음 듣는 목소리였다.',
      },
    ],
  },

  // ── 악마: "최하라. 좋다. 바닥에서 시작한 자가 남을 밟고 설 때 제일 아름답게 웃는다."
  {
    id: 'pr_demon_temptation',
    stage: 'youth',
    weight: 60,
    forced: true,
    when: { ageMin: 15, ...LOW, kind: ['demon'], notFlags: ['demon_stolen_gift', 'soul_mortgaged'] },
    text:
      '재감정을 앞둔 밤, {contractor:은} 침상 머리맡에 앉아 {name}의 귀에 입술을 댔다. "{rival}의 등급, 봤지? 그 아이가 가진 걸 원하지. 숨기지 마라. 밤마다 그 이름을 이를 갈며 부르는 소리, 다 들린다."\n\n' +
      '그것이 웃었다. "가져라. 방법은 내가 알려 주마. 값은… 나중에 이야기하자."',
    choices: [
      {
        text: '{rival}의 재능을 빼앗는다',
        effects: { grade: 2, toll: 10, affinity: 10, traits: { cold: 6, ambition: 5, compassion: -5 }, flags: ['demon_stolen_gift'] },
        risk: { chance: 0.28, effects: { toll: 12, affinity: -4, traits: { cold: 4, suspicion: 3 }, flags: ['rival_vengeful'] }, result: '{rival}의 재능은 제 주인을 놓지 않았다. {contractor}의 손톱이 미끄러졌고, {rival:은} 꿈에서 깨어 {name}의 그림자를 똑똑히 보았다. 등급은 그대로였다. 원한만 남았다.' },
        result: '다음 날 {rival:은} 재감정에서 피를 토했다. 유리판 위의 핏방울은 아무 모양도 만들지 못했다. 같은 날 {name}의 재감정 통지서에는 두 단계 높은 등급이 적혀 있었다. {contractor:은} 그날 하루 종일 콧노래를 불렀다.',
      },
      {
        text: '영혼 한 조각을 내준다',
        effects: { grade: 1, toll: 8, affinity: 6, traits: { ambition: 4, cold: 3 }, lose: '영혼의 한 조각', flags: ['soul_mortgaged'] },
        risk: { chance: 0.16, effects: { toll: 10, affinity: 4, lose: '영혼의 한 조각', flags: ['soul_mortgaged', 'soul_cheated'] }, result: '영혼 조각은 건네졌다. 등급은 오르지 않았다. "이런. 값이 모자랐군." {contractor:이} 웃었다. "그래도 맡긴 건 맡긴 거다. 이자는 붙는다."' },
        result: '아프지 않았다. 그게 더 무서웠다. 가슴 어딘가에 손톱만 한 빈자리가 생겼고, 재감정 통지서의 등급은 한 단계 올라 있었다. "이자는 천천히 붙는다." 악마가 속삭였다.',
      },
      {
        text: '유혹을 뿌리친다',
        effects: { dominance: 12, affinity: -6, traits: { compassion: 3, devotion: 3 } },
        result: '{contractor:은} 한참 웃었다. "좋아. 버텨 봐라. 사람은 배고플 때 다시 묻게 되어 있다." 그날 밤, {name:은} 오래 잠들지 못했다.',
      },
    ],
  },
  {
    id: 'pr_demon_rival_return',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 23, kind: ['demon'], flags: ['demon_stolen_gift'] },
    text:
      '골목 끝에서 {rival:을} 다시 만났다. 재능을 잃은 뒤로 계단을 하나씩 굴러떨어진 얼굴이었다. {rival:은} {name:을} 똑바로 보았다.\n\n' +
      '"너였지. 그날 밤, 네 그림자가 웃는 걸 봤어."',
    choices: [
      {
        text: '재능을 돌려준다',
        effects: { grade: -2, affinity: -12, dominance: 10, traits: { compassion: 7, cold: -4 }, unflags: ['demon_stolen_gift'], flags: ['gift_returned'] },
        result: '{contractor:은} 처음으로 화를 냈다. 그래도 계약은 계약이었다. 재능은 {rival}에게 돌아갔고, {name}의 등급은 원래 자리로 떨어졌다. {rival:은} 고맙다고 하지 않았다. 그게 맞았다.',
      },
      {
        text: '악마에게 마저 끝내게 한다',
        effects: { toll: 12, affinity: 12, traits: { cold: 8, compassion: -8 }, flags: ['rival_destroyed'] },
        risk: { chance: 0.24, effects: { grade: -2, toll: 14, affinity: -8, traits: { cold: 4 }, lose: '왼손의 감각', unflags: ['demon_stolen_gift'] }, result: '{contractor:이} 손을 뻗은 순간, {rival}의 계약체가 그 손을 물었다. 훔친 재능이 비명과 함께 제 주인에게 돌아갔다. {name:은} 등급과 함께 왼손의 감각도 잃었다.' },
        result: '"드디어." {contractor:이} 속삭였다. 그 뒤로 {rival:을} 본 사람은 없다. {name}의 그림자는 그날 이후 한 뼘 더 검어졌다.',
      },
      {
        text: '"증명해 봐."',
        effects: { toll: 5, traits: { cold: 5, suspicion: 4 }, flags: ['rival_vengeful'] },
        result: '{rival:은} 아무것도 증명하지 못했다. 대신 떠나기 전에 말했다. "언젠가 네 그림자가 너를 팔 거야. 내가 그날을 볼 거고."',
      },
    ],
  },
  {
    id: 'pr_demon_interest',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 30, kind: ['demon'], flags: ['soul_mortgaged'] },
    text:
      '{contractor:이} 오래된 장부를 펼쳤다. 영혼 한 조각을 맡긴 날 옆에, 날마다 조금씩 불어난 숫자가 적혀 있었다.\n\n' +
      '"이자가 꽤 붙었다." 그것이 혀를 찼다. "자, 무엇으로 갚겠나. 네가 가장 아끼는 사람의 웃음도 괜찮다. 아주 맛있거든."',
    choices: [
      {
        text: '{love}의 웃음으로 갚는다',
        effects: { toll: 6, affinity: 8, traits: { cold: 6, compassion: -5 }, lose: '사랑하는 사람의 웃음', unflags: ['soul_mortgaged'], flags: ['love_smile_sold'] },
        result: '그날 이후 {love:은} 웃지 않았다. 이유를 몰라 스스로를 오래 탓했다. {name:은} 그 곁에 앉아 있었다. 아무 말도 하지 않았다.',
      },
      {
        text: '내 남은 영혼으로 갚는다',
        effects: { toll: 18, affinity: 4, traits: { devotion: 4 }, unflags: ['soul_mortgaged'] },
        result: '빈자리가 손바닥만큼 넓어졌다. 기쁜 일에도 웃음이 반 박자 늦게 나왔다. 그래도 장부의 그 줄은 지워졌다.',
      },
      {
        text: '빌린 등급을 돌려준다',
        when: { notFlags: ['soul_cheated'] },
        effects: { grade: -1, affinity: -8, dominance: 8, regain: '영혼의 한 조각', unflags: ['soul_mortgaged'] },
        result: '"재미없군." {contractor:은} 영혼 조각을 돌려주고 등급을 거두어 갔다. 빈자리는 메워졌지만, 그 자리만 이상하게 차가웠다.',
      },
    ],
  },

  // ── 세이렌: "낮은 음부터 시작하는 노래가 제일 오래 남아. …원하면, 저 사람들 귀에 다른 숫자를 불러 줄 수 있어."
  {
    id: 'pr_singer_lure',
    stage: 'youth',
    weight: 60,
    forced: true,
    when: { ageMin: 15, ...LOW, kind: ['singer'], notFlags: ['siren_song', 'siren_duet'] },
    text:
      '재감정 날 아침, {contractor:이} {name}의 어깨에 내려앉아 속삭였다. "내가 노래할게. 감정관은 듣고 싶은 숫자를 듣게 될 거야."\n\n' +
      '감정실 문틈으로 늙은 감정관의 등이 보였다. {contractor}의 목에서 아주 낮은 첫 음이 새어 나왔다.',
    choices: [
      {
        text: '감정관에게 노래를 들려준다',
        effects: { grade: 2, toll: 8, affinity: 6, traits: { impulse: 3, cold: 3 }, flags: ['siren_song'] },
        risk: { chance: 0.28, effects: { rank: -1, toll: 8, traits: { impulse: 3, suspicion: 3 } }, result: '감정관은 귀에 밀랍을 막고 있었다. 노래가 벽에 부딪혀 돌아왔다. 감정관은 등급 옆에 한 줄을 더 적었다. "세이렌 계약자. 감시 요망."' },
        result: '감정관의 눈이 천천히 풀렸다. 그는 유리판을 보지도 않고 두 단계 높은 등급을 적었다. 그날 밤부터 그는 그 노래를 흥얼거렸다. 멈추지 못했다.',
      },
      {
        text: '내 목소리를 얹어 함께 부른다',
        effects: { grade: 1, toll: 6, affinity: 10, traits: { devotion: 4 }, lose: '목소리의 한 음', flags: ['siren_duet'] },
        risk: { chance: 0.2, effects: { toll: 8, affinity: 6, lose: '목소리의 한 음' }, result: '두 목소리가 엇갈렸다. 노래는 감정관에게 닿지 못하고 흩어졌다. 등급은 그대로였다. 잃은 한 음만 돌아오지 않았다.' },
        result: '두 목소리가 겹치자 감정실의 촛불이 한쪽으로 기울었다. 등급은 한 단계 올랐다. 그날 이후 {name:은} 아무리 애써도 가장 높은 음 하나를 낼 수 없었다.',
      },
      {
        text: '귀를 막고 듣지 않는다',
        effects: { dominance: 10, affinity: -6, traits: { suspicion: 3 } },
        result: '{contractor:은} 노래를 멈추고 오래 {name:을} 바라보았다. "…괜찮아. 노래는 기다릴 줄 알아."',
      },
    ],
  },
  {
    id: 'pr_singer_echo',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 25, kind: ['singer'], flags: ['siren_song'] },
    text:
      '그 늙은 감정관이 거리를 헤매고 있었다. 몇 년째 같은 노래를 흥얼거리며, 밤마다 우물 쪽으로 조금씩 더 가까이 걸어간다고 했다.\n\n' +
      '{contractor:이} 창가에서 그를 내려다보았다. "끝까지 들으면, 그는 노래 속으로 들어가게 돼."',
    choices: [
      {
        text: '노래를 거둔다',
        effects: { grade: -2, affinity: -8, traits: { compassion: 6, devotion: 2 }, unflags: ['siren_song'], flags: ['song_withdrawn'] },
        result: '{contractor:이} 마지막 음을 삼켰다. 감정관은 우물가에서 멈춰 서서 한참 울었다. 다음 감정 대조에서 {name}의 등급은 원래대로 돌아가 있었다.',
      },
      {
        text: '노래가 끝나게 둔다',
        effects: { toll: 10, affinity: 8, traits: { cold: 6, compassion: -5 }, flags: ['appraiser_drowned'] },
        result: '사흘 뒤, 우물 바닥에서 노랫소리가 들린다는 소문이 돌았다. 그 감정관을 다시 본 사람은 없다. 그가 적은 등급은 이제 아무도 고칠 수 없게 되었다.',
      },
      {
        text: '더 많은 사람에게 들려준다',
        when: { affinityMin: 50 },
        effects: { rank: 1, toll: 12, affinity: 10, traits: { cold: 6, ambition: 5, compassion: -6 }, flags: ['city_enchanted'] },
        risk: { chance: 0.24, effects: { grade: -2, rank: -1, toll: 14, affinity: -4, traits: { suspicion: 4 }, unflags: ['siren_song'] }, result: '노래가 계약소 담을 넘자, 밀랍으로 귀를 막은 감찰관들이 왔다. 홀린 서기들의 기록이 모두 다시 대조되었고, {name}의 등급은 원래대로 돌아갔다. 수배서에는 {contractor}의 노래 악보가 함께 붙었다.' },
        result: '그해 겨울, 계약소의 서기들이 하나둘 같은 노래를 흥얼거리기 시작했다. {name}의 서류는 묻지도 않고 통과되었다. 노래를 멈춘 사람은 아무도 없었다.',
      },
    ],
  },
  {
    id: 'pr_singer_voice',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 30, kind: ['singer'], flags: ['siren_duet'] },
    text:
      '{contractor:이} 혼자 노래하다 말고 {name:을} 돌아보았다. "그날 우리 노래, 기억나? 한 음이 모자라. 네 목소리가 조금만 더 있으면 완성될 것 같아."\n\n' +
      '그것이 아주 가까이 다가왔다. "남은 것도 줄래? 영원히 불러 줄게. 너 대신."',
    choices: [
      {
        text: '남은 목소리를 내준다',
        effects: { toll: 14, affinity: 14, traits: { devotion: 6 }, lose: '목소리', unflags: ['siren_duet'], flags: ['voiceless'] },
        result: '마지막으로 낸 소리는 이름 하나였다. 누구의 이름이었는지는 {name}만 안다. 그날부터 {contractor:이} {name} 대신 말했다. 그 목소리는 {name}의 것과 똑같았다.',
      },
      {
        text: '노래를 끝낸다',
        effects: { grade: -1, affinity: -10, dominance: 10, traits: { compassion: 2 }, regain: '목소리의 한 음', unflags: ['siren_duet'] },
        result: '{contractor:은} 미완성인 노래를 접었다. 한 음이 돌아왔고, 등급은 한 단계 내려갔다. 그 뒤로 그것은 한동안 노래하지 않았다.',
      },
    ],
  },
  // ── 베히모스: "…상관없다. 싸우면 이긴다." 잠든 짐승을 다 깨우면 감정판이 다른 숫자를 읽는다
  {
    id: 'pr_beast_rouse',
    stage: 'youth',
    weight: 60,
    forced: true,
    when: { ageMin: 15, ...LOW, kind: ['beast'], notFlags: ['beast_roused', 'beast_sleepless'] },
    text:
      '재감정 날에도 감정판이 읽은 것은 잠든 짐승의 숨소리뿐이었다. {contractor:이} 몸속 깊은 곳에서 한쪽 눈을 떴다. "…깨울까. 다. 그러면 저 판이 깨진다."\n\n' +
      '짐승은 천 년을 자는 것이다. 다 깨우면 다시 재우기 어렵다는 것을, {name:은} 어렴풋이 알았다.',
    choices: [
      {
        text: '감정실에서 짐승을 다 깨운다',
        effects: { grade: 2, toll: 8, affinity: 8, traits: { impulse: 6 }, lose: '말 몇 마디', flags: ['beast_roused'] },
        risk: { chance: 0.28, effects: { rank: -1, toll: 12, affinity: 4, traits: { impulse: 5 }, lose: '말 몇 마디' }, result: '짐승이 깨어났다. 너무 많이. 감정판 대신 감정실 문이 부서졌다. 경비가 {name:을} 끌어냈고, 등급은 그대로 적혔다. 그 옆에 "위험"이라는 붉은 글씨가 더해졌다.' },
        result: '유리판에 금이 갔다. 감정관은 떨리는 손으로 두 단계 높은 등급을 적었다. 그날부터 {name:은} 가끔 쉬운 낱말이 떠오르지 않았다. 대신 목 안에서 낮은 소리가 났다.',
      },
      {
        text: '내 잠을 먹여 반만 깨운다',
        effects: { grade: 1, toll: 5, affinity: 6, traits: { cold: 3 }, lose: '깊은 잠', flags: ['beast_sleepless'] },
        risk: { chance: 0.16, effects: { toll: 7, traits: { cold: 2 }, lose: '깊은 잠' }, result: '짐승은 {name}의 밤을 먹고도 일어나지 않았다. 등급은 그대로였다. 잃은 잠만 돌아오지 않았다.' },
        result: '짐승이 {name}의 밤을 먹고 반쯤 일어났다. 등급은 한 단계 올랐다. 그날 이후 {name:은} 눈을 감아도 잠들지 못했다. 몸속의 짐승이 대신 꿈을 꾸었다.',
      },
      {
        text: '그대로 재워 둔다',
        effects: { dominance: 8, affinity: -4, traits: { devotion: 3 } },
        result: '"…그래. 잔다." 짐승은 다시 눈을 감았다. 낮은 등급이 적혔지만, 그날 밤 {name:은} 아주 깊이 잤다.',
      },
    ],
  },
  {
    id: 'pr_beast_rampage',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 22, kind: ['beast'], flags: ['beast_roused'] },
    text:
      '깨어난 짐승은 다시 잠들지 않았다. 시장 한복판에서 누군가 {name}의 어깨를 밀쳤고, 다음 순간 좌판 세 개가 뒤집혀 있었다. 사람들이 비명을 지르며 흩어졌다.\n\n' +
      '{contractor:이} 거칠게 숨을 쉬었다. "…멈추기 싫다."',
    choices: [
      {
        text: '짐승을 억지로 재운다',
        effects: { grade: -2, affinity: -10, dominance: 12, traits: { devotion: 4, impulse: -4 }, regain: '말 몇 마디', unflags: ['beast_roused'], flags: ['beast_lulled'] },
        result: '사흘 밤낮을 짐승과 씨름했다. 마침내 숨소리가 느려졌다. 다음 감정 대조에서 {name}의 등급은 원래대로 내려가 있었다. 잃었던 낱말 몇 개가 돌아왔다.',
      },
      {
        text: '멈추지 않게 둔다',
        effects: { rank: -1, toll: 12, affinity: 8, traits: { impulse: 6, compassion: -5 }, flags: ['beast_rampage'] },
        result: '그날 시장에서 다친 사람은 열하나였다. 경비대가 {name}의 이름을 수배서에 적었다. 짐승은 배불러서 행복해 보였다. 등급은 그대로 남았다.',
      },
      {
        text: '남은 말을 주고 짐승을 붙든다',
        when: { affinityMin: 50 },
        effects: { toll: 10, affinity: 12, traits: { devotion: 5, cold: 3 }, lose: '말하는 능력', unflags: ['beast_roused'], flags: ['wordless'] },
        risk: { chance: 0.2, effects: { rank: -1, toll: 14, affinity: 4, lose: '말하는 능력', flags: ['wordless', 'beast_rampage'] }, result: '말을 받아 삼킨 짐승은 오히려 더 크게 울부짖었다. {name:은} 말을 잃었고, 짐승은 멈추지 않았다. 그날 시장의 일은 수배서가 되었다.' },
        result: '"…말. 받는다. 그럼 너 말 듣는다." 짐승은 멈췄다. 그날 이후 {name:은} 다시는 말하지 못했다. 짐승은 그 뒤로 {name}의 손짓 하나에 멈추었다.',
      },
    ],
  },
  {
    id: 'pr_beast_insomnia',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 28, kind: ['beast'], flags: ['beast_sleepless'] },
    text:
      '몇 해째 잠들지 못했다. 낮과 밤의 경계가 흐려지고, 생각이 자꾸 끊겼다. {love}의 이름이 기억나지 않던 날도 있었다.\n\n' +
      '{contractor:이} 속에서 뒤척였다. "…아직 배고프다. 더 줘. 네 생각."',
    choices: [
      {
        text: '생각까지 내준다',
        effects: { toll: 14, affinity: 12, traits: { impulse: 8, cold: 4, suspicion: -4 }, lose: '이성의 한 조각', unflags: ['beast_sleepless'], flags: ['reason_eaten'] },
        result: '머릿속이 조용해졌다. 걱정도, 계산도 사라졌다. 남은 것은 배고픔과 냄새와 무리뿐이었다. {name:은} 그날 처음으로 짐승처럼 웃었다.',
      },
      {
        text: '짐승을 재우고 잠을 되찾는다',
        effects: { grade: -1, affinity: -8, dominance: 10, traits: { compassion: 2 }, regain: '깊은 잠', unflags: ['beast_sleepless'] },
        result: '짐승이 마지못해 눈을 감았다. 그 밤, {name:은} 몇 해 만에 꿈을 꾸었다. 등급은 한 단계 내려갔다. 아침에 {love}의 이름이 먼저 떠올랐다.',
      },
    ],
  },

  // ── 망령: "괜찮아. 저 사람들은 몰라. 나는 알아." 망령은 죽은 계약자들의 기억을 안다
  {
    id: 'pr_wraith_memory',
    stage: 'youth',
    weight: 60,
    forced: true,
    when: { ageMin: 15, ...LOW, kind: ['wraith'], notFlags: ['wraith_worn', 'wraith_years'] },
    text:
      '{contractor:이} 오래된 묘지로 {name:을} 데려갔다. 이끼 낀 묘비 하나에 특등급 계약자의 이름이 새겨져 있었다. "이 사람의 기억, 내가 아직 갖고 있어. 입혀 줄까? 감정판은 그 기억의 무게를 잴 거야."\n\n' +
      '망령이 덧붙였다. "아니면, 네 남은 해를 조금 줘. 그 무게로도 충분해."',
    choices: [
      {
        text: '죽은 계약자의 기억을 입는다',
        effects: { grade: 2, toll: 10, affinity: 8, traits: { suspicion: 4, devotion: 3 }, lose: '어린 날의 기억 몇 개', flags: ['wraith_worn'] },
        risk: { chance: 0.28, effects: { toll: 12, affinity: -4, traits: { suspicion: 5 }, lose: '어린 날의 기억 몇 개' }, result: '기억이 너무 무거웠다. 남의 마지막 날이 {name}의 어린 날 위로 쏟아졌다. 감정판은 흐린 빛만 냈고, 등급은 그대로였다. {name:은} 그 뒤로 자기 어머니의 얼굴과 낯선 여자의 얼굴을 자주 헷갈렸다.' },
        result: '그날 밤 {name:은} 모르는 사람의 꿈을 꾸었다. 넓은 저택, 금빛 계단, 마지막 숨. 재감정 통지서에는 두 단계 높은 등급이 적혀 있었다. 대신 어린 날의 기억 몇 개가 자리를 비켜 주었다.',
      },
      {
        text: '남은 해를 몇 해 내준다',
        effects: { grade: 1, toll: 12, affinity: 10, traits: { devotion: 4 }, lose: '몇 해의 수명', flags: ['wraith_years'] },
        risk: { chance: 0.16, effects: { toll: 12, affinity: 6, lose: '몇 해의 수명' }, result: '망령은 몇 해를 받아 갔다. 감정판은 움직이지 않았다. "…미안. 생각보다 가벼웠어." 망령은 오래 {name}의 곁에 웅크려 있었다.' },
        result: '아프지 않았다. 다만 거울 속 얼굴에 주름 하나가 일찍 생겼다. 재감정 통지서의 등급은 한 단계 올라 있었다.',
      },
      {
        text: '아무것도 빌리지 않는다',
        effects: { dominance: 8, affinity: -4, traits: { compassion: 3 } },
        result: '"그래. 네가 원하면." 망령은 묘비를 쓸어 주었다. "나는 계속 알아. 네가 얼마짜리인지."',
      },
    ],
  },
  {
    id: 'pr_wraith_haunt',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 26, kind: ['wraith'], flags: ['wraith_worn'] },
    text:
      '입은 기억이 자라기 시작했다. {name:은} 가 본 적 없는 골목을 알았고, 모르는 사람의 원수를 미워했다. 어느 아침에는 거울을 보고 낯선 이름을 불렀다. 자기 이름 대신.\n\n' +
      '{contractor:이} 속삭였다. "그 사람, 끝내지 못한 일이 있었어. 기억이 그걸 하고 싶어 해."',
    choices: [
      {
        text: '기억을 벗어 돌려준다',
        effects: { grade: -2, affinity: -8, dominance: 10, traits: { compassion: 4 }, unflags: ['wraith_worn'] },
        result: '사흘을 앓았다. 남의 기억이 빠져나간 자리는 텅 비어 있었다. 다음 감정 대조에서 {name}의 등급은 원래대로 내려갔다. 잃었던 어린 날은 돌아오지 않았다.',
      },
      {
        text: '그 사람으로 살게 둔다',
        effects: { toll: 12, affinity: 8, traits: { suspicion: 5, cold: 4 }, lose: '내 이름의 기억', flags: ['lived_by_dead'] },
        result: '사람들은 {name:이} 변했다고 했다. 말투도, 걸음도, 웃는 법도. {name:은} 이제 그 말이 무슨 뜻인지 몰랐다. 원래의 {name:을} 기억하는 것은 망령뿐이었다.',
      },
      {
        text: '끝내지 못한 일을 대신 끝낸다',
        when: { affinityMin: 50 },
        effects: { rank: 1, toll: 10, affinity: 10, traits: { devotion: 5 }, unflags: ['wraith_worn'], flags: ['dead_vow_kept'] },
        risk: { chance: 0.24, effects: { rank: -1, toll: 16, traits: { suspicion: 5 }, lose: '내 이름의 기억', flags: ['lived_by_dead'] }, result: '끝내지 못한 일은 복수였다. 상대는 이미 늙었지만, 그 집안은 아직 힘이 있었다. 일은 실패했고, 기억은 떠나지 않았다. {name:은} 남의 원한을 짊어진 채 계단 아래로 밀려났다.' },
        result: '오래된 약속 하나를 지켰다. 이끼 낀 비석 앞에 꽃을 두자, 머릿속이 조용해졌다. 기억은 떠나면서 등급을 두고 갔다. 그 집안은 {name:을} 은인으로 불렀다.',
      },
    ],
  },
  {
    id: 'pr_wraith_debt',
    stage: ['midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 40, kind: ['wraith'], flags: ['wraith_years'] },
    text:
      '{contractor:이} 손가락을 꼽았다. "그때 받은 몇 해 말이야. 나한테 오래 있다 보니 불었어. 네 남은 해에서 조금만 더."\n\n' +
      '망령은 늘 그랬듯 미안한 얼굴이었다. 그래서 더 거절하기 어려웠다.',
    choices: [
      {
        text: '몇 해를 더 내준다',
        effects: { toll: 14, affinity: 10, traits: { devotion: 4 }, lose: '몇 해의 수명', unflags: ['wraith_years'] },
        result: '머리가 한 해 만에 하얗게 셌다. 망령은 그 머리를 오래 쓰다듬었다. "고마워. 끝날 때까지 곁에 있을게."',
      },
      {
        text: '받은 등급을 돌려준다',
        effects: { grade: -1, affinity: -8, dominance: 8, unflags: ['wraith_years'] },
        result: '"…그래, 그게 맞아." 망령은 등급을 거두어 갔다. 그해 겨울, 거울 속 주름 하나가 옅어졌다.',
      },
    ],
  },

  // ── 정령: "에이, 저 유리판 고장 났나 봐." 정령은 선악을 모르고, 감정석에도 숨어들 수 있다
  {
    id: 'pr_spirit_stone',
    stage: 'youth',
    weight: 60,
    forced: true,
    when: { ageMin: 15, ...LOW, kind: ['spirit'], notFlags: ['spirit_in_stone', 'spirit_numb'] },
    text:
      '{contractor:이} 감정석 주위를 빙글빙글 돌았다. "고장 난 거 맞다니까. 내가 저 안에 들어가서 반짝여 줄게. 재밌겠다!"\n\n' +
      '정령은 웃고 있었다. 들키면 어떻게 되는지는 생각하지 않는 얼굴이었다.',
    choices: [
      {
        text: '정령을 감정석에 숨긴다',
        effects: { grade: 2, toll: 8, affinity: 8, traits: { impulse: 5 }, lose: '온기를 느끼는 감각', flags: ['spirit_in_stone'] },
        risk: { chance: 0.32, effects: { rank: -1, toll: 10, affinity: -6, traits: { impulse: 3, suspicion: 3 }, lose: '온기를 느끼는 감각' }, result: '정령이 너무 신나게 반짝였다. 감정석에 금이 갔다. 감정관들이 몰려왔고, {name:은} "감정석을 깬 아이"라는 이름을 얻었다. 등급은 그대로였다. 정령은 깔깔 웃었다.' },
        result: '감정석이 봄날처럼 빛났다. 감정관들이 서로 얼굴을 보았다. 재감정 통지서에는 두 단계 높은 등급이 적혀 있었다. 그날부터 {name:은} 손이 차가운지 따뜻한지 잘 몰랐다.',
      },
      {
        text: '정령에게 몸을 빌려준다',
        effects: { grade: 1, toll: 6, affinity: 6, traits: { impulse: 3 }, lose: '아픔을 느끼는 감각', flags: ['spirit_numb'] },
        risk: { chance: 0.16, effects: { toll: 8, affinity: 4, lose: '아픔을 느끼는 감각' }, result: '정령이 {name}의 몸으로 감정실을 뛰어다녔다. 유리판은 그 움직임을 따라가지 못했다. 등급은 그대로였다. 다만 그날 이후 넘어져도 아프지 않았다.' },
        result: '정령이 {name}의 팔다리로 감정실을 가로질렀다. 유리판이 그 힘을 다시 쟀다. 등급은 한 단계 올랐다. 그날 밤 {name:은} 손바닥이 찢어진 것을 피를 보고서야 알았다.',
      },
      {
        text: '하지 말라고 한다',
        effects: { dominance: 8, affinity: -4, traits: { devotion: 3 } },
        result: '"에이, 재미없어." 정령은 입을 삐죽이고 창밖으로 날아갔다. 저녁이 되자 아무 일 없었다는 듯 돌아왔다.',
      },
    ],
  },
  {
    id: 'pr_spirit_cracks',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 24, kind: ['spirit'], flags: ['spirit_in_stone'] },
    text:
      '정령은 감정석에서 나오지 않았다. 재밌다고 했다. 그해 계약소의 감정이 모두 이상하게 나왔다. 상등급 집안 아이가 최하를 받았고, 우물 아이 하나는 특등급을 받았다가 이튿날 다시 최하가 되었다.\n\n' +
      '감찰관들이 감정석을 해체하기로 했다. 안에 무엇이 있는지 보겠다고.',
    choices: [
      {
        text: '정령을 불러낸다',
        effects: { grade: -2, affinity: -8, dominance: 10, traits: { compassion: 4 }, unflags: ['spirit_in_stone'] },
        result: '정령은 투덜거리며 돌에서 빠져나왔다. 감정석은 다시 조용해졌고, 다음 대조에서 {name}의 등급은 원래대로 내려갔다. 그해 감정을 망친 아이들은 아무도 보상받지 못했다.',
      },
      {
        text: '그대로 둔다',
        effects: { toll: 10, affinity: 8, traits: { cold: 5, compassion: -5 }, flags: ['stones_broken'] },
        result: '감찰관들이 감정석을 열었을 때, 정령은 이미 옆 돌로 옮겨 가 있었다. 결국 아무것도 찾지 못했다. 그해 등급이 엉망이 된 아이 수십 명의 기록은 그대로 남았다.',
      },
      {
        text: '정령에게 감찰관의 눈을 가리게 한다',
        when: { affinityMin: 50 },
        effects: { toll: 12, affinity: 10, traits: { cold: 5, impulse: 4 }, flags: ['auditor_blinded'] },
        risk: { chance: 0.28, effects: { grade: -2, rank: -1, toll: 12, affinity: -4, unflags: ['spirit_in_stone'] }, result: '감찰관의 계약체가 정령을 낚아챘다. 감정석에서 끌려 나온 정령은 {name}의 이름을 해맑게 불렀다. 등급은 원래대로 돌아갔고, 이름은 수배서에 올랐다.' },
        result: '정령이 감찰관의 눈꺼풀 위에 앉았다. 감찰관은 돌 안을 한참 들여다보고도 아무것도 보지 못했다. 그 뒤로 그는 안경을 썼다. 안경으로도 고쳐지지 않았다.',
      },
    ],
  },
  {
    id: 'pr_spirit_numb',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 30, kind: ['spirit'], flags: ['spirit_numb'] },
    text:
      '아픔을 모르는 몸은 다치는 줄도 몰랐다. 어느 날 {name:은} 부러진 다리로 반나절을 걸어 다녔다. 의원이 고개를 저었다. "이대로면 다음엔 모르는 사이에 죽습니다."\n\n' +
      '{contractor:은} 신기하다는 듯 부러진 다리를 쿡쿡 찔렀다. "다른 감각도 줄래? 그럼 더 세질 텐데."',
    choices: [
      {
        text: '감각을 더 내준다',
        effects: { toll: 14, affinity: 10, traits: { impulse: 5, compassion: -3 }, lose: '촉각', unflags: ['spirit_numb'], flags: ['senseless'] },
        result: '다리는 정령이 붙여 주었다. 그 뒤로 {name:은} 무엇을 만져도 아무것도 느끼지 못했다. {love}의 손도.',
      },
      {
        text: '감각을 돌려받는다',
        effects: { grade: -1, affinity: -8, dominance: 8, regain: '아픔을 느끼는 감각', unflags: ['spirit_numb'] },
        result: '아픔이 한꺼번에 돌아왔다. 부러진 다리, 찢어진 손바닥, 몇 해 동안 모르고 지나친 상처들까지. {name:은} 사흘을 울었다. 등급은 한 단계 내려갔다.',
      },
    ],
  },

  // ── 신의 잔재: "인간의 저울로 신의 그릇을 재려 하는군." 신은 숭배를 원하고, 자유의지를 가져간다
  {
    id: 'pr_god_altar',
    stage: 'youth',
    weight: 60,
    forced: true,
    when: { ageMin: 15, ...LOW, kind: ['godRemnant'], notFlags: ['god_vow', 'god_miracle'] },
    text:
      '무너진 신전의 제단 위에서 {contractor:이} 빛났다. "감정판이 너를 더 큰 그릇으로 읽게 해 주마. 대신 무릎을 꿇어라. 앞으로 네가 고를 길 하나를 내게 맡겨라."\n\n' +
      '"아니면 저들 앞에서 기적을 보여 주어라. 신은 보는 눈이 많을수록 커진다."',
    choices: [
      {
        text: '무릎을 꿇고 맹세한다',
        effects: { grade: 2, toll: 8, affinity: 10, traits: { devotion: 8, suspicion: -3 }, lose: '자유의지의 한 조각', flags: ['god_vow'] },
        risk: { chance: 0.24, effects: { toll: 10, affinity: 4, traits: { devotion: 6 }, lose: '자유의지의 한 조각', flags: ['god_vow', 'god_unpaid'] }, result: '맹세는 받아들여졌다. 그릇은 보이지 않았다. "아직 이르다." 신이 말했다. 등급은 그대로였다. 맹세만 남았다.' },
        result: '무릎이 돌바닥에 닿는 순간, 감정소 쪽에서 종이 울렸다. 재감정 통지서에는 두 단계 높은 등급이 적혀 있었다. 그날부터 {name:은} 가끔 자기 손이 먼저 움직이는 것을 느꼈다.',
      },
      {
        text: '사람들 앞에서 기적을 보인다',
        effects: { grade: 1, toll: 6, affinity: 6, traits: { ambition: 5, devotion: 3 }, flags: ['god_miracle'] },
        risk: { chance: 0.28, effects: { rank: -1, toll: 8, affinity: -4, traits: { suspicion: 4 }, flags: ['false_prophet'] }, result: '기적은 반쯤만 일어났다. 시든 꽃은 피어나다 말고 재가 되었고, 구경꾼 하나가 화상을 입었다. 사람들은 {name:을} 거짓 예언자라고 불렀다. 등급은 그대로였다.' },
        result: '광장의 마른 우물에서 물이 솟았다. 사람들이 무릎을 꿇었다. 감정관은 소문을 듣고 {name:을} 다시 불렀고, 등급을 한 단계 올려 적었다.',
      },
      {
        text: '고개를 숙이지 않는다',
        effects: { dominance: 10, affinity: -6, traits: { suspicion: 3 } },
        result: '빛이 잦아들었다. "인간은 늘 늦게 무릎을 꿇지." 신은 노여워하지 않았다. 기다릴 뿐이었다.',
      },
    ],
  },
  {
    id: 'pr_god_tithe',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 27, kind: ['godRemnant'], flags: ['god_vow'] },
    text:
      '맹세한 길 하나를 받으러 신이 왔다. "{love}의 곁을 떠나 내 신전을 지켜라. 그것이 네가 맡긴 길이다."\n\n' +
      '{name}의 발이 저절로 신전 쪽으로 한 걸음 움직였다.',
    choices: [
      {
        text: '맹세대로 따른다',
        effects: { toll: 12, affinity: 10, traits: { devotion: 8, compassion: -3 }, lose: '스스로 고를 자유', unflags: ['god_vow'], flags: ['temple_keeper'] },
        result: '{name:은} 짐을 쌌다. {love:은} 문 앞에서 오래 서 있었다. 신전의 촛불은 그날부터 꺼진 적이 없었다. {name:은} 가끔, 그게 자기가 원한 일이었는지 생각했다. 오래 생각하지는 못했다.',
      },
      {
        text: '맹세를 깬다',
        when: { flags: ['god_unpaid'] },
        effects: { affinity: -12, dominance: 12, traits: { suspicion: 6, compassion: 3 }, unflags: ['god_vow', 'god_unpaid'], flags: ['vow_broken'] },
        result: '발을 억지로 돌려세웠다. 무릎이 꺾였다. "받은 것도 없이 맹세했더냐." 신은 처음으로 웃음기 없는 목소리를 냈다. 거두어 갈 그릇이 없어서였는지, 신은 아무것도 가져가지 않았다. 다만 그날 이후 한동안 신의 목소리가 들리지 않았다.',
      },
      {
        text: '맹세를 깬다',
        when: { notFlags: ['god_unpaid'] },
        effects: { grade: -2, affinity: -12, dominance: 12, traits: { suspicion: 4, compassion: 3 }, unflags: ['god_vow'], flags: ['vow_broken'] },
        result: '발을 억지로 돌려세웠다. 무릎이 꺾였다. 신은 내주었던 그릇을 거두어 갔고, 다음 대조에서 등급은 원래대로 내려갔다. 그날 저녁, {love}의 손은 따뜻했다.',
      },
      {
        text: '"신이라면, 둘 다 지키게 해 주십시오."',
        when: { affinityMin: 50 },
        effects: { toll: 8, affinity: 6, traits: { devotion: 4 }, unflags: ['god_vow'], flags: ['god_bargained'] },
        risk: { chance: 0.28, effects: { toll: 14, affinity: -6, traits: { devotion: 4 }, lose: '스스로 고를 자유', unflags: ['god_vow'], flags: ['temple_keeper'] }, result: '신은 웃지 않았다. "신에게 흥정하는 자는 두 배를 낸다." 다음 날 정신을 차려 보니 {name:은} 신전 계단에 앉아 있었다. 어떻게 왔는지 기억나지 않았다.' },
        result: '긴 침묵 끝에 신이 웃었다. "건방지구나. 마음에 든다." 낮에는 {love}의 곁에, 밤에는 신전에. {name}의 잠은 짧아졌지만, 둘 다 잃지 않았다.',
      },
    ],
  },
  {
    id: 'pr_god_flock',
    stage: ['youngAdult', 'midlife', 'elder'],
    weight: 50,
    forced: true,
    when: { ageMin: 26, kind: ['godRemnant'], flags: ['god_miracle'] },
    text:
      '기적을 본 사람들이 {name}의 집 앞에 모이기 시작했다. 병든 아이를 안은 어머니, 다리를 저는 노인, 빚에 쫓기는 상인. 모두 한 번만 더 기적을 보여 달라고 했다.\n\n' +
      '{contractor:이} 만족스럽게 빛났다. "보라. 신은 이렇게 커진다."',
    choices: [
      {
        text: '사람들을 돌려보낸다',
        effects: { grade: -1, affinity: -8, dominance: 8, traits: { compassion: 2, suspicion: 3 }, unflags: ['god_miracle'] },
        result: '문을 닫았다. 사람들은 며칠을 문 앞에서 울다 흩어졌다. 신은 실망한 듯 작아졌고, 등급도 한 단계 내려갔다.',
      },
      {
        text: '그들의 예언자가 된다',
        effects: { rank: 1, toll: 10, affinity: 10, traits: { ambition: 5, devotion: 5 }, lose: '평범한 하루', unflags: ['god_miracle'], flags: ['prophet'] },
        risk: { chance: 0.24, effects: { rank: -2, toll: 14, affinity: 4, traits: { suspicion: 6 }, unflags: ['god_miracle'], flags: ['heretic'] }, result: '신도가 백을 넘자 계약소가 움직였다. 허가받지 않은 숭배는 죄였다. 신도들은 흩어졌고, {name}의 이름은 이단자 명부에 올랐다. 신은 감옥 벽 너머에서도 빛났다.' },
        result: '신도가 백을 넘었다. 그들은 {name}의 집을 작은 신전으로 바꾸었다. 계약소조차 함부로 손대지 못했다. 다만 {name:은} 이제 시장에 나가 빵 하나 사 먹는 일조차 할 수 없었다.',
      },
    ],
  },
];
