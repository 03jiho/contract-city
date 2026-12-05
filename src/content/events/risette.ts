// 리세트의 생: 비밀 이름 '리세트'로 태어난 생 (engine/life.ts RISETTE_NAME).
// 백 년 전 이름 없는 우물, 사다리꾼의 딸. 해방회를 처음 세운 여자다. 그림자는 도플갱어: 흉내 내다가 끝내 자리를 빼앗는 것.
// 지금의 생에 전해지는 전설(events/factions.ts fs_lib_*): 리세트는 혈서 세 줄을 한 번에 써서 계약체를 놓아주었다.
// 실제로 무슨 일이 있었는지는 이 생에서 정해진다. era: 'risette' 사건만 이 생에 나온다. 서른셋 무렵, 세 줄의 밤(rs_three_lines)에서 끝난다. 결말 셋:
//   자리를 바꾼 여자(risette_swap)  : "나를 놓아라" — 그림자 자리는 비워 둘 수 없어서, 도플갱어가 사람의 자리에 선다 (전설의 진실)
//   빈자리(risette_empty)           : 그 숨은 조항을 알았다면(rs_clause_known) "누구도 내 자리에 서지 마라"까지 쓴다. 자유롭게 죽는다
//   매달린 실(risette_hanged)       : 세 줄을 다 쓰기 전에 잡혀 교수대에 선다 (자수·소탕·이른 죽음)
// 지금의 생에 나오는 귀띔(지하실 벽의 이름)과 결말의 메아리도 여기 있다 (era 없음).
import type { EventDef, FillerDef } from '../../engine/types';

const R = 'risette' as const;

export const risette: EventDef[] = [
  // ── 유년기: 둘인 아이 ─────────────────────────────────
  {
    id: 'rs_birth',
    era: R,
    stage: 'childhood',
    forced: true,
    text:
      '하이델력 천백 몇 해, 이름 없는 우물의 둘째 사다리 끝 판잣집에서 여자아이가 태어났다. 어머니는 아이를 {name:이라} 불렀다. 우물에서는 이름을 짧게 짓는다. 위에서 불러도 바닥까지 들리게.\n\n' +
      '등불 아래에서 아기의 그림자가 둘로 갈라졌다. 하이델에서는 흔한 일이다. 다만 두 번째 그림자가 아기의 울음을 따라 했다. 반 박자 늦게. 어머니는 웃었다. "벌써 친구가 생겼네."',
  },
  {
    id: 'rs_treasure',
    era: R,
    stage: 'childhood',
    forced: true,
    when: { ageMin: 4 },
    text:
      '어머니가 {name:을} 처음으로 사다리 셋째 칸에 올려 주었다. "우물에서는 한 손을 꼭 쥐고 있어야 해. 다른 손으로 무엇을 놓치든, 그 하나만은 놓지 마."\n\n' +
      '{name:은} 사다리를 꼭 쥐고 생각했다. 놓치지 않을 것 하나.',
    choices: [
      { text: '어머니의 손', effects: { treasure: 'family', traits: { devotion: 3 } } },
      { text: '옆 사다리의 단짝', effects: { treasure: 'friend', traits: { compassion: 3 } } },
      { text: '우물 위로 보이던 하늘의 기억', effects: { treasure: 'memory', traits: { suspicion: 3 } } },
      { text: '빵 굽는 냄새와 물소리', effects: { treasure: 'senses', traits: { impulse: 3 } } },
      { text: '사다리 꼭대기 너머의 자유', effects: { treasure: 'freedom', traits: { ambition: 3 } } },
      { text: '어머니가 지어 준 짧은 이름', effects: { treasure: 'name', traits: { cold: 3 } } },
    ],
  },
  {
    id: 'rs_two_answer',
    era: R,
    stage: 'childhood',
    forced: true,
    when: { ageMin: 5 },
    text: '저녁에 어머니가 사다리 아래에서 "{name}!" 하고 불렀다. 대답이 둘 돌아왔다. 하나는 {name}의 입에서, 하나는 등 뒤 판잣집 벽에서. 어머니는 잠깐 멈칫하더니 벽 쪽을 향해 팔을 벌렸다.',
    choices: [
      { text: '"엄마, 나 여기 있어!" 달려가 안긴다', effects: { traits: { impulse: 3, devotion: 3 }, dominance: 4 }, result: '어머니는 {name:을} 안고 한참 웃었다. 벽의 그림자도 팔을 벌린 채 웃었다. 어머니를 안을 팔이 없어서, 조금 늦게 팔을 내렸다.' },
      { text: '가만히 서서, 어머니가 누구를 안는지 본다', effects: { traits: { suspicion: 5, cold: 2 } }, result: '어머니는 벽에 대고 팔을 오므렸다가, 허전한 듯 돌아보았다. "어머, 거기 있었니." {name:은} 그날 처음 알았다. 엄마도 헷갈린다.' },
      { text: '그림자에게 손을 흔든다', effects: { traits: { compassion: 4 }, affinity: 6 }, result: '벽의 그림자가 손을 흔들었다. 반 박자 늦게. 그리고 그날 밤 처음으로 {name}의 꿈에 나왔다. 꿈속의 그것은 {name:과} 똑같이 생겼고, 똑같이 배가 고팠다.' },
    ],
  },
  {
    id: 'rs_friend',
    era: R,
    stage: 'childhood',
    forced: true,
    when: { ageMin: 6 },
    text: '셋째 사다리 집 아이 {friend:은} 사다리를 {name:보다} 빨리 탔다. 꼭대기 칸에 걸터앉아 위를 가리켰다. "저기 위엔 그림자를 사고파는 시장이 있대. 좋은 그림자는 집 한 채 값이래. 우리 거 팔면 위로 올라갈 수 있을까?"',
    choices: [
      { text: '"그림자는 파는 게 아냐." 옆 칸에 앉는다', effects: { traits: { compassion: 4, devotion: 2 }, flags: ['rs_friend'] }, result: '{friend:은} 입을 삐죽였지만 그날부터 둘은 매일 꼭대기 칸에서 만났다. 위에서 떨어지는 빵 부스러기를 반씩 나눴다.' },
      { text: '"내 건 안 팔려. 반 박자 늦거든." 같이 웃는다', effects: { traits: { impulse: 3 }, affinity: 3, flags: ['rs_friend'] }, result: '{friend:이} 배를 잡고 웃었다. {name}의 그림자도 웃었다. 이번에는 늦지 않았다.' },
    ],
  },
  {
    id: 'rs_grace_night',
    era: R,
    stage: 'childhood',
    forced: true,
    when: { ageMin: 8 },
    spectacle: { art: 'end_well_eye', tone: 'dread', title: '은총의 밤', sub: '국왕 폐하의 은총이 우물에 내린다' },
    text:
      '동지 밤, 회랑의 근위병들이 등불을 들고 사다리를 내려왔다. 우물 사람들은 문을 걸어 잠갔다. 근위병들은 넷째 사다리 집 문을 두드렸다. "국왕 폐하의 은총이다." 그 집 할아버지가 흰옷을 입고 나왔다.\n\n' +
      '할아버지는 우물 한가운데 바닥 없는 구멍 가장자리에 섰다. 그리고 내려갔다. 사다리도 밧줄도 없이.',
    choices: [
      { text: '문틈으로 끝까지 본다', effects: { traits: { suspicion: 5, cold: 3 } }, result: '할아버지가 내려간 뒤, 바닥에서 무언가 씹는 소리가 아주 작게 올라왔다. {name:은} 그 소리를 평생 잊지 못했다.' },
      { text: '넷째 사다리 집 꼬마를 우리 집에 숨긴다', effects: { traits: { compassion: 6, impulse: 3 }, toll: 2 }, result: '꼬마는 밤새 {name}의 이불 속에서 떨었다. 새벽에 그림자가 꼬마의 등을 쓸어 주었다. {name:이} 시킨 적 없는 손길이었다.' },
      { text: '어머니 품에 얼굴을 묻는다', effects: { traits: { devotion: 4 } }, result: '어머니가 귀를 막아 주었다. 그래도 들렸다. 어머니의 심장이 너무 빨리 뛰는 소리가.' },
    ],
  },
  {
    id: 'rs_chores',
    era: R,
    stage: 'childhood',
    when: { ageMin: 7 },
    text: '{name:이} 낮잠에서 깨어 보니 물 긷기가 다 끝나 있었다. 어머니가 머리를 쓰다듬었다. "오늘 참 착하더라. 한 번도 안 쉬고." {name:은} 한 번도 일어난 적이 없었다. 발밑의 그림자가 시치미를 떼고 있었다.',
    choices: [
      { text: '"고마워." 그림자에게 속삭인다', effects: { traits: { compassion: 3 }, affinity: 8, dominance: -6 }, result: '그 뒤로 그림자는 자주 대신 일했다. 어머니는 딸이 부지런해졌다고 좋아했다. {name:은} 조금 쓸쓸했다. 어머니가 칭찬한 건 내가 아니었다.' },
      { text: '"다시는 내 대신 하지 마."', effects: { traits: { suspicion: 4, ambition: 2 }, dominance: 8, affinity: -4 }, result: '그림자는 고개를 끄덕였다. 반 박자 늦게. 그날 밤 꿈에서 그것이 물었다. "왜? 나도 칭찬받고 싶어."' },
    ],
  },
  {
    id: 'rs_numbered',
    era: R,
    stage: 'childhood',
    when: { ageMin: 9 },
    text: '우물 맨 아래 칸에는 그림자가 하나뿐인 사람들이 산다. 계약을 잃은 사람들이다. 사람들은 그들을 번호로 불렀다. 칠번 아저씨는 늘 추워했다. 한여름에도 이불을 둘렀다. "그림자 자리가 비면, 거기로 바람이 들어와."',
    choices: [
      { text: '"그 자리에 다른 게 들어오면요?"', effects: { traits: { suspicion: 5 } }, result: '칠번 아저씨가 {name:을} 오래 보았다. "그건 더 나빠. 들어온 게 주인 행세를 하거든." 아저씨는 이불을 여몄다. "그래서 빈자리가 차라리 낫단다. 춥기만 하지."' },
      { text: '내 이불을 가져다준다', effects: { traits: { compassion: 5, devotion: 2 } }, result: '칠번 아저씨는 이불을 받고 울었다. 다음 날 아저씨의 집 앞에는 이불이 두 채 놓여 있었다. 하나는 {name:이} 가져다준 적 없는 것이었다.' },
    ],
  },
  {
    id: 'rs_rival',
    era: R,
    stage: 'childhood',
    forced: true,
    when: { ageMin: 10 },
    text: '첫째 사다리 집 {rival:은} 우물 아이들 중 유일하게 글을 읽었다. 버려진 장부 조각으로 혼자 배웠다고 했다. "난 여기서 나갈 거야. 계약소에 들어가서, 감찰관이 될 거야. 감찰관은 위에서 내려다보는 사람이니까."',
    choices: [
      { text: '"나도 글 가르쳐 줘."', effects: { traits: { ambition: 4, suspicion: 2 }, flags: ['rs_rival'] }, result: '{rival:은} 귀찮다면서도 가르쳐 주었다. 둘은 우물 벽에 숯으로 글자를 썼다. 첫 글자는 둘 다 자기 이름이었다.' },
      { text: '"위에서 내려다보는 게 그렇게 좋아?"', effects: { traits: { compassion: 3, impulse: 3 }, flags: ['rs_rival'] }, result: '{rival:이} 얼굴을 붉혔다. "넌 몰라. 아래에서만 사는 게 어떤 건지." 우물 아이가 우물 아이에게 할 말은 아니었다. 둘 다 그걸 알았다.' },
    ],
  },

  // ── 소년기: 장부의 빚 ─────────────────────────────────
  {
    id: 'rs_debt',
    era: R,
    stage: 'youth',
    forced: true,
    when: { ageMin: 13 },
    text: '어머니가 사다리에서 떨어졌다. 다리는 다시 굽혀지지 않았다. 의원비는 계약소에서 빌렸다. 계약소의 빚은 그림자로도 갚을 수 있었다. 서기가 {name:을} 위아래로 훑었다. "글을 읽나? 그럼 보관소 심부름꾼으로 갚아라. 열 해."',
    choices: [
      { text: '고개를 숙이고 서명한다', effects: { traits: { devotion: 4, cold: 2 }, flags: ['rs_archive_job'] }, result: '{name:은} 자기 이름을 서명란에 적었다. 그림자도 바닥에 똑같이 적었다. 서기는 그 글씨를 못 본 척했다.' },
      { text: '"그림자 반쪽으로는 얼마죠?"', effects: { traits: { ambition: 4, suspicion: 3 }, affinity: -5, flags: ['rs_archive_job'] }, result: '서기가 웃었다. "그림자는 반쪽으로 안 팔린다, 꼬마야. 통째로 아니면 없지." 발밑에서 그림자가 {name}의 발목을 꽉 쥐었다. 처음 느끼는 힘이었다.' },
    ],
  },
  {
    id: 'rs_rule',
    era: R,
    stage: 'youth',
    forced: true,
    when: { ageMin: 14, flags: ['rs_archive_job'] },
    text:
      '보관소의 장부들은 사람 키보다 높이 쌓여 있었다. 심부름 틈틈이 {name:은} 장부를 읽었다. 그리고 손바닥에 새겨진 세 줄이 무엇인지 처음 알았다.\n\n' +
      '「혈서 한 줄은 계약체에게 한 번 명할 권리. 한 줄마다 정산의 날이 앞당겨진다. 세 줄을 한 번에, 한 문장으로 쓰면, 계약 그 자체를 고쳐 쓸 수 있다. 다만 고쳐 쓴 계약도 계약이다.」',
    choices: [
      { text: '그 장을 외운다', effects: { traits: { suspicion: 5, ambition: 2 } }, result: '그날 밤 {name:은} 손바닥을 등불에 비춰 보았다. 세 줄이 맥박처럼 뛰었다. 그림자도 제 손바닥을 비춰 보고 있었다. 그것의 손바닥에는 줄이 없었다.' },
      { text: '그 장을 찢어 품에 숨긴다', effects: { traits: { impulse: 4, ambition: 3 }, toll: 2 }, result: '찢어 낸 종이는 따뜻했다. 피로 쓴 글씨였다. {name:은} 그 종이를 평생 지니고 다녔다.' },
    ],
  },
  {
    id: 'rs_friend_sold',
    era: R,
    stage: 'youth',
    forced: true,
    when: { ageMin: 15, flags: ['rs_friend'] },
    text: '{friend:이} 그림자를 팔았다. 아버지의 빚 때문이었다. 회랑의 그림자 시장에서 받은 돈으로 셋째 사다리 집은 위층 방을 얻었다. {friend:은} 새 방 창가에 이불을 두르고 앉아 있었다. 한여름이었다. "춥다, {name}. 이상하지."',
    choices: [
      { text: '옆에 앉아 손을 잡는다', effects: { traits: { compassion: 6, devotion: 3 }, flags: ['rs_friend_hollow'] }, result: '{friend}의 손은 얼음 같았다. {name}의 그림자가 슬그머니 {friend}의 빈 발밑으로 기어갔다. {friend:이} 놀라 숨을 들이켰다. "따뜻해." {name:은} 그림자를 얼른 불러들였다. 왜 그랬는지 자기도 몰랐다.' },
      { text: '시장에 가서 그림자를 되사려 한다', effects: { traits: { impulse: 5, ambition: 3 }, toll: 4, flags: ['rs_friend_hollow'] }, result: '그림자 상인은 병 하나를 흔들어 보였다. 병 속에서 {friend}의 그림자가 유리벽을 긁고 있었다. 값은 열 해 치 빚이었다. {name:은} 빈손으로 돌아왔다.' },
      { text: '"왜 그랬어!" 화를 낸다', effects: { traits: { cold: 4, impulse: 3 }, flags: ['rs_friend_hollow'] }, result: '{friend:은} 대답하지 않았다. 창밖으로 우물을 내려다보며 이불만 여몄다. 그날부터 둘은 꼭대기 칸에서 만나지 않았다.' },
    ],
  },
  {
    id: 'rs_faces',
    era: R,
    stage: 'youth',
    when: { ageMin: 15 },
    text: '보관소 깊은 서고는 감찰관만 들어갈 수 있었다. 그림자가 속삭였다. "내가 얼굴을 빌려줄까? 저기 저 감찰관 얼굴. 반나절이면 돼." 도플갱어는 남의 얼굴을 준다. 그 대신 자기 얼굴을 조금씩 가져간다.',
    choices: [
      { text: '감찰관의 얼굴로 깊은 서고에 들어간다', effects: { traits: { suspicion: 4, impulse: 4 }, affinity: 6, lose: '거울 속 자기 얼굴의 또렷함', flags: ['rs_vault'] }, result: '서고 문지기는 경례를 했다. 깊은 서고의 공기는 차갑고 오래되었다. 돌아와 거울을 보았을 때, {name}의 얼굴이 아주 조금 흐릿했다. 거울 속 그림자만 또렷했다.' },
      { text: '"내 얼굴이면 충분해."', effects: { traits: { devotion: 3, cold: 2 }, dominance: 6 }, result: '그림자는 시무룩하게 발밑으로 돌아갔다. 그날 밤 거울에 비친 {name}의 얼굴이 반 박자 늦게 웃었다.' },
    ],
  },
  {
    id: 'rs_clause',
    era: R,
    stage: ['youth', 'youngAdult'],
    forced: true,
    when: { ageMin: 17, flags: ['rs_vault'] },
    text:
      '깊은 서고 맨 아래 칸에 계약서 원본들이 있었다. 하이델의 모든 계약서는 같은 문장으로 끝났다. 너무 작은 글씨라 서기들도 읽지 않는 줄이었다.\n\n' +
      '「계약자가 계약을 거두더라도, 그림자의 자리는 비워 둘 수 없다. 빈자리에는 계약체가 대신 선다. 단, 계약자가 그 자리를 비워 두라고 명하면 이 조항은 지워진다.」',
    choices: [
      { text: '마지막 문장을 손바닥에 새기듯 외운다', effects: { traits: { suspicion: 6, devotion: 3 }, flags: ['rs_clause_known'] }, result: '{name:은} 서고를 나오며 그 문장을 몇 번이고 되뇌었다. 발밑의 그림자가 처음으로 {name:을} 따라 하지 않았다. 그냥 가만히 있었다.' },
      { text: '그 장을 촛불에 태운다', effects: { traits: { impulse: 5, cold: 3 }, flags: ['rs_clause_known'], affinity: -6 }, result: '종이는 타지 않았다. 대신 글씨만 떠올라 {name}의 손등에 내려앉았다가 사라졌다. 그림자가 아주 작게, 아쉬운 소리를 냈다.' },
    ],
  },
  {
    id: 'rs_rival_badge',
    era: R,
    stage: 'youth',
    when: { ageMin: 17, flags: ['rs_rival'] },
    text: '{rival:이} 계약소 견습 감찰관의 휘장을 달고 우물로 내려왔다. 그리고 {name:을} 따로 불렀다. "우물에서 그림자 끊는 얘기를 하는 놈들이 있대. 이름을 알려 주면, 너를 위로 데려가 줄게. 어머니도."',
    choices: [
      { text: '"그런 사람 몰라."', effects: { traits: { devotion: 4, suspicion: 3 } }, result: '{rival:은} 오래 {name:을} 보았다. "넌 거짓말할 때 그림자가 먼저 고개를 돌려." 그리고 사다리를 올라갔다. 다시는 묻지 않았다.' },
      { text: '"너야말로 내려와. 같이 하자."', effects: { traits: { compassion: 4, impulse: 4 }, flags: ['rs_rival_seed'] }, result: '{rival:이} 웃었다. 처음 보는 쓸쓸한 웃음이었다. "난 이제 못 내려와. 휘장을 단 날, 계약소 장부에 내 그림자가 등록됐거든." 그래도 그날 {rival:은} 사다리 중간에서 한 번 뒤돌아보았다.' },
      { text: '아무 이름이나 하나 댄다', effects: { traits: { cold: 6, ambition: 3 }, toll: 4 }, result: '{name:이} 댄 이름은 이미 죽은 사람의 것이었다. {rival:은} 알면서도 받아 적었다. 둘은 그날 서로를 조금 더 미워하게 되었고, 조금 더 알게 되었다.' },
    ],
  },
  {
    id: 'rs_love',
    era: R,
    stage: ['youth', 'youngAdult'],
    when: { ageMin: 18 },
    text: '부서진 사다리를 고치러 온 수리공 {love:은} 일하면서 노래를 불렀다. 우물 바닥까지 울리는 목소리였다. 노래가 끝나자 {love:이} {name}의 발밑을 보고 웃었다. "네 그림자, 내 노래를 따라 부르던데. 반 박자 늦게."',
    choices: [
      { text: '"한 곡 더 불러 줘."', effects: { traits: { impulse: 4, compassion: 3 }, flags: ['rs_love'] }, result: '그날 이후 사다리는 자주 부서졌다. {love:은} 자주 왔다. 둘 다 이유를 알았지만 말하지 않았다.' },
      { text: '그림자를 발로 덮는다', effects: { traits: { suspicion: 3, cold: 2 }, dominance: 4 }, result: '{love:은} 어깨를 으쓱하고 연장을 챙겼다. 사다리는 그 뒤로 튼튼했다. 아쉬울 만큼.' },
    ],
  },
  {
    id: 'rs_mother',
    era: R,
    stage: 'youth',
    when: { ageMin: 16 },
    weight: 14,
    text: '어머니가 숨을 거뒀다. 장례 날 밤, 판잣집 벽에 어머니의 그림자가 비쳤다. 등불을 든 손, 굽은 다리. {name:은} 숨을 멈췄다. 그림자였다. {name}의 도플갱어가 어머니의 모습을 하고 있었다.',
    choices: [
      { text: '"…조금만 더 그러고 있어 줘."', effects: { traits: { devotion: 5 }, affinity: 10, dominance: -8 }, result: '그림자는 밤새 어머니의 모습으로 벽에 앉아 있었다. 새벽에 {name:이} 잠들자, 그것은 {name}의 모습으로 돌아왔다. 아주 천천히. 아쉬운 듯이.' },
      { text: '"그만둬. 엄마는 엄마야."', effects: { traits: { suspicion: 4, cold: 3 }, dominance: 8 }, result: '그림자는 곧바로 {name}의 모습으로 돌아왔다. 그리고 처음으로 사과했다. "흉내 내면 가질 수 있는 줄 알았어." 무엇을, 이라고는 말하지 않았다.' },
    ],
  },
  {
    id: 'rs_kinder',
    era: R,
    stage: ['youth', 'youngAdult'],
    when: { ageMin: 17 },
    weight: 12,
    text: '이웃들이 {name:에게} 고맙다고 했다. 간밤에 아픈 아이를 업고 의원까지 사다리를 올라 줘서. {name:은} 간밤에 내내 잤다. 사람들은 요즘 {name:이} 부쩍 다정해졌다고 했다. 발밑의 그림자는 조용히 손을 비볐다.',
    choices: [
      { text: '"네가 한 거니까 네 거야." 그림자에게 말한다', effects: { traits: { compassion: 4 }, affinity: 8, dominance: -6 }, result: '그림자가 처음으로 {name:보다} 먼저 웃었다. 반 박자 빠르게.' },
      { text: '밤에 문 앞을 실로 묶어 둔다', effects: { traits: { suspicion: 5 }, dominance: 6, affinity: -4 }, result: '다음 날 아침 실은 그대로였다. 그런데 이웃들은 또 고맙다고 했다. 실 아래로, 그림자는 얼마든지 지나갈 수 있었다.' },
    ],
  },

  // ── 청년기: 해방회를 세우다 ─────────────────────────────
  {
    id: 'rs_cellar',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 20 },
    spectacle: { art: 'seal', tone: 'mystery', title: '지하실의 첫 밤', sub: '실 한 가닥과 열한 사람' },
    text:
      '우물 맨 아래, 버려진 저수조의 지하실. {name:이} 부른 사람은 열한 명이었다. 칠번 아저씨, 그림자를 판 아이의 부모, 은총으로 할아버지를 잃은 넷째 사다리 집 사람들.\n\n' +
      '{name:은} 붉은 실 한 타래를 꺼냈다. 어머니가 사다리 매듭을 짓던 실이었다. "우리는 계약에 묶여 태어났어요. 그럼 우리끼리도 하나 묶읍시다. 끊기 위한 매듭으로." 열한 사람이 손목을 내밀었다.',
    choices: [
      { text: '"그림자가 둘이어도, 사람은 하나예요." 자유를 말한다', effects: { traits: { compassion: 5, devotion: 3 }, flags: ['rs_founded'] }, result: '사람들은 그 모임을 해방회라 불렀다. {name:이} 지은 이름이 아니었다. 실을 감은 손목들이 등불 아래에서 떨렸다. 그림자들도 손목을 내밀었다. 실을 감을 수 없는 손목을.' },
      { text: '"은총의 밤을 멈춥시다." 분노를 말한다', effects: { traits: { impulse: 5, cold: 3 }, flags: ['rs_founded'] }, result: '넷째 사다리 집 사람들이 가장 먼저 손목을 내밀었다. 사람들은 그 모임을 해방회라 불렀다. 그날 밤 지하실의 등불이 유난히 붉었다.' },
      { text: '"계약서를 읽읍시다. 끝까지." 장부를 말한다', effects: { traits: { suspicion: 5, ambition: 3 }, flags: ['rs_founded'] }, result: '{name:은} 보관소에서 읽은 것을 말해 주었다. 세 줄, 한 문장, 고쳐 쓴 계약. 사람들은 그 모임을 해방회라 불렀다. 그리고 {name:을} 처음으로 「리세트 언니」라 불렀다.' },
    ],
  },
  {
    id: 'rs_knife',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 22, flags: ['rs_founded'] },
    text: '해방회의 젊은 대장장이가 칼로 제 그림자를 끊으려 했다. 그림자의 발목, 사람의 발목이 맞닿은 자리를. 칼은 그림자를 지나 사람의 발목만 갈랐다. 피가 멈추지 않았다. 죽어 가며 그가 웃었다. "봐요. 안 끊어지네."',
    choices: [
      { text: '"칼로는 안 돼. 장부로 끊어야 해."', effects: { traits: { suspicion: 4, devotion: 3 }, toll: 3 }, result: '그날부터 해방회는 칼을 들지 않았다. 대신 글을 배웠다. {name:은} 밤마다 지하실에서 계약서 읽는 법을 가르쳤다.' },
      { text: '그의 실을 풀어 내 손목에 하나 더 감는다', effects: { traits: { devotion: 5, compassion: 3 }, toll: 4 }, result: '{name}의 손목에 실이 두 줄이 되었다. 해방회 사람들은 그 뒤로 죽은 동료의 실을 이어 감았다. 살아남은 자의 손목이 점점 무거워졌다.' },
    ],
  },
  {
    id: 'rs_raid',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 24, flags: ['rs_founded'] },
    spectacle: { art: 'ruin', tone: 'dread', title: '첫 소탕', sub: '감찰관의 등불이 사다리를 내려온다' },
    text: '자정, 감찰관들이 등불을 들고 사다리를 내려왔다. 맨 앞에 {rival:이} 있었다. 지하실로 이어진 길은 하나뿐이었다. 그림자가 {name:에게} 속삭였다. "내가 네가 될게. 끌려가는 건 나야. 넌 숨어."',
    choices: [
      {
        text: '그림자를 내보낸다',
        effects: { traits: { suspicion: 3, devotion: 2 }, affinity: 8, dominance: -10 },
        result: '{name}의 얼굴을 한 그것이 두 손을 내밀고 끌려갔다. 사흘 뒤, 감옥 문 앞에 {name:이} 서 있었다는 소문이 돌았다. 아무도 다치지 않은 얼굴로, 반 박자 늦게 웃으며. 감찰관들은 그 뒤로 {name:을} 잡을 수 없는 여자라고 불렀다.',
      },
      { text: '"아니. 내가 나간다." 앞으로 나선다', effects: { traits: { impulse: 5, compassion: 4 }, dominance: 8, toll: 6 }, result: '{name:은} 사흘 동안 감옥에 있었다. 매를 맞았다. 그림자도 같이 맞았다. 나흘째, {rival:이} 감옥 문을 몰래 열어 두었다. 아무 말도 없이.' },
      { text: '동료 하나를 내주고 빠져나간다', effects: { traits: { cold: 7, ambition: 3 }, toll: 6, lose: '대장장이 동생의 신뢰' }, result: '해방회는 살아남았다. 끌려간 동료의 손목에서 실이 풀려 사다리에 걸려 있었다. {name:은} 그 실을 주워 손목에 감았다. 손목이 또 무거워졌다.' },
    ],
  },
  {
    id: 'rs_ledger_fire',
    era: R,
    stage: 'youngAdult',
    when: { ageMin: 23, flags: ['rs_founded'] },
    weight: 18,
    text: '보관소에는 우물 사람들의 번호가 적힌 장부가 있었다. 우물 사람들은 이름 대신 그 번호로 은총에 뽑혔다. {name:은} 아직 보관소 열쇠를 갖고 있었다.',
    choices: [
      { text: '장부를 불태운다', effects: { traits: { impulse: 6, compassion: 4 }, toll: 6 }, result: '그날 밤 우물 사람 삼천 명의 번호가 불탔다. 다음 날 아침 우물의 벽마다 이름이 적혀 있었다. 그림자의 손으로 쓴 글씨였다. 반 박자 늦게 마른 잉크로.' },
      { text: '번호 옆에 이름을 하나하나 적어 넣는다', effects: { traits: { devotion: 6, suspicion: 2 }, toll: 2 }, result: '석 달이 걸렸다. 삼천 개의 번호 옆에 삼천 개의 이름. 은총의 밤에 근위병이 장부를 펼치자 번호가 아니라 이름이 보였다. 그해 근위병 하나가 사다리 중간에서 돌아갔다.' },
    ],
  },
  {
    id: 'rs_prefer',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 26, flags: ['rs_founded'] },
    text:
      '해방회는 백 명이 되었다. 지하실에 다 들어가지 않았다. {name:이} 연설을 마치자 사람들이 박수를 쳤다. 그런데 사람들의 눈이 {name:이} 아니라 벽을 보고 있었다. 등불에 비친 {name}의 그림자가 아직 팔을 들고 서 있었다.\n\n' +
      '나중에 한 아이가 말했다. "언니 그림자가 더 말을 잘해. 언니가 쉴 때 그림자가 대신 얘기해 주잖아." {name:은} 그런 적이 없었다.',
    choices: [
      { text: '"오늘 밤은 네가 해." 그림자에게 맡긴다', effects: { traits: { compassion: 3, impulse: 3 }, affinity: 10, dominance: -10, flags: ['rs_mirror_leads'] }, result: '그날 밤 {name:은} 지하실 구석에서 자기 목소리로 하는 연설을 들었다. 더 다정하고, 더 확신에 찬 목소리였다. 사람들이 울었다. {name:도} 울었다. 이유는 달랐다.' },
      { text: '"그건 내 자리야." 그림자와 맞선다', effects: { traits: { suspicion: 5, ambition: 4 }, dominance: 12, affinity: -8 }, result: '그림자가 처음으로 반 박자 빠르게 대답했다. "알아. 그래서 갖고 싶은 거야." 그리고 순순히 발밑으로 돌아갔다. 너무 순순히.' },
      { text: '"넌 뭘 원해?" 묻는다', effects: { traits: { compassion: 4, suspicion: 4 } }, result: '"한 번만." 그림자가 말했다. "한 번만 네 자리에 서 보고 싶어. 해가 비추는 쪽에. 백 년쯤." 농담처럼 들렸다. 그림자는 농담을 할 줄 몰랐다.' },
    ],
  },
  {
    id: 'rs_love_flee',
    era: R,
    stage: 'youngAdult',
    when: { ageMin: 25, flags: ['rs_love'] },
    weight: 25,
    text: '{love:이} 지도 한 장을 펼쳤다. 국경 너머 아르벤으로 가는 길이었다. "같이 가자. 거긴 그림자가 하나인 사람이 대부분이래. 아무도 실을 감지 않아도 돼."',
    choices: [
      { text: '"해방회를 두고 갈 수 없어."', effects: { traits: { devotion: 5, cold: 2 } }, result: '{love:은} 지도를 접었다. 그리고 다음 날 지하실에 나타나 손목을 내밀었다. "그럼 나도 묶어." 그날부터 해방회의 집회는 노래로 시작했다.' },
      { text: '"세 줄을 다 쓰고 나면. 그때 가자."', effects: { traits: { impulse: 3, compassion: 3 } }, result: '{love:은} 웃으며 새끼손가락을 걸었다. 그림자도 새끼손가락을 걸었다. {love}의 그림자와. 둘 다 반 박자 늦게.' },
    ],
  },
  {
    id: 'rs_rival_warn',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 28, flags: ['rs_rival', 'rs_founded'] },
    text: '감찰관장이 된 {rival:이} 혼자 사다리를 내려왔다. 휘장을 떼어 주머니에 넣은 채였다. "다음 달 대소탕이야. 회랑이 이번엔 교수대를 우물 가장자리에 세우래. 도망쳐, {name}. 이번엔 내가 문을 열어 줄 수 없어."',
    choices: [
      { text: '"고마워." 그 손을 잡는다', effects: { traits: { compassion: 4, devotion: 3 } }, result: '{rival}의 손은 떨리고 있었다. 첫째 사다리 집 꼬마의 손이었다. 숯으로 우물 벽에 이름을 쓰던.' },
      { text: '"그럼 같이 끊자. 네 그림자도."', when: { flags: ['rs_rival_seed'] }, effects: { traits: { impulse: 4, compassion: 4 }, flags: ['rs_rival_turned'] }, result: '{rival:은} 한참 아무 말도 하지 않았다. 그러다 주머니에서 휘장을 꺼내 {name}의 손에 쥐여 주었다. "소탕 날짜가 바뀌면 이걸 사다리에 걸어 둘게." 그날부터 해방회에는 위에서 내려오는 귀가 생겼다.' },
      { text: '"넌 결국 위에서 내려다보는구나."', effects: { traits: { cold: 5, ambition: 3 } }, result: '{rival}의 얼굴이 굳었다. "그래. 그래서 보이는 게 있어. 교수대 자리 같은 거." 그리고 사다리를 올라갔다. 이번에는 뒤돌아보지 않았다.' },
    ],
  },
  {
    id: 'rs_grace_stop',
    era: R,
    stage: 'youngAdult',
    when: { ageMin: 27, flags: ['rs_founded'] },
    weight: 20,
    text: '또 동지가 왔다. 이번에 흰옷을 입은 건 칠번 아저씨였다. 그림자가 하나뿐인 사람은 바닥이 좋아하지 않는다고 근위병들이 말했다. 그래도 번호가 뽑혔다. 아저씨는 담담했다. "괜찮다. 어차피 추웠어."',
    choices: [
      { text: '해방회를 이끌고 행렬을 막는다', effects: { traits: { impulse: 6, compassion: 4 }, toll: 6, dominance: 4 }, result: '근위병들은 물러섰다. 그해 처음으로 은총의 밤이 하루 미뤄졌다. 다음 날 바닥은 칠번 아저씨 대신 넷째 사다리 하나를 통째로 가져갔다. {name:은} 처음으로 바닥이 화를 낸다는 걸 알았다.' },
      { text: '아저씨의 손목에 실을 감아 준다', effects: { traits: { devotion: 5, compassion: 3 } }, result: '아저씨는 실을 감은 채 내려갔다. 바닥에서 씹는 소리가 들리지 않았다. 대신 오래, 실이 풀리는 소리가 들렸다.' },
    ],
  },
  {
    id: 'rs_friend_end',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 29, flags: ['rs_friend_hollow'] },
    text:
      '그림자를 판 지 열네 해. {friend:은} 이제 일어나지 못했다. 이불을 다섯 채 둘러도 입술이 파랬다. {name:이} 손을 잡자 {friend:이} 웃었다.\n\n' +
      '"있잖아, 빈자리는 춥기만 해. 근데 다른 데서 들은 얘기가 있어. 그림자를 거둔 사람한테는 빈자리가 안 생긴대. 계약체가 대신 그 자리에 선대. 그게 사람인 척하고 산대. 그러니까 {name}, 혹시 끊게 되면… 빈자리로 해 달라고 꼭 적어."',
    choices: [
      { text: '"약속할게."', effects: { traits: { devotion: 5, compassion: 4 }, flags: ['rs_clause_known'], lose: '단짝 {friend}' }, result: '{friend:은} 그날 밤 숨을 거뒀다. 그림자 하나 없이, 아주 작게. {name:은} 그 손목에 자기 실 한 가닥을 감아 주었다. 발밑의 그림자가 오래 {friend}의 빈 발밑을 보았다.' },
      { text: '아무 말 없이 곁에 눕는다', effects: { traits: { compassion: 5 }, flags: ['rs_clause_known'], lose: '단짝 {friend}' }, result: '새벽까지 둘은 꼭대기 칸 이야기를 했다. 빵 부스러기, 위에서 떨어지던 햇빛. {friend:은} 이야기 도중에 잠들었고, 깨지 않았다.' },
    ],
  },
  {
    id: 'rs_mirror_mask',
    era: R,
    stage: 'youngAdult',
    when: { ageMin: 30, flags: ['rs_founded'] },
    weight: 18,
    text: '거울을 보던 {name:이} 멈칫했다. 거울 속 얼굴이 낯설었다. 아니, 낯선 게 아니라 너무 익숙했다. 매일 밤 벽에 비치던 얼굴. 그림자의 얼굴이 {name}의 얼굴을 닮아 가는 게 아니었다. {name}의 얼굴이 그림자를 닮아 가고 있었다.',
    choices: [
      { text: '거울을 돌려 벽을 보게 한다', effects: { traits: { suspicion: 4, cold: 3 }, dominance: 5 }, result: '그 뒤로 판잣집의 거울은 늘 벽을 보고 걸려 있었다. 지금도 하이델 우물 사람들은 거울을 벽 쪽으로 건다. 왜 그러는지는 잊었다.' },
      { text: '"우리, 누가 누군지 헷갈리면 어떡하지?"', effects: { traits: { compassion: 3, impulse: 3 }, affinity: 6 }, result: '"괜찮아." 그림자가 말했다. "헷갈리는 건 남들이야. 우리는 알잖아." {name:은} 그 말이 위로인지 경고인지 몰랐다.' },
    ],
  },
  {
    id: 'rs_hunt',
    era: R,
    stage: 'youngAdult',
    forced: true,
    when: { ageMin: 32, flags: ['rs_founded'] },
    spectacle: { art: 'end_risette_hanged', tone: 'dread', title: '교수대', sub: '우물 가장자리에 기둥이 섰다' },
    text:
      '우물 가장자리에 교수대가 섰다. 수배서에는 {name}의 얼굴이 그려져 있었다. 그런데 그 얼굴은 반 박자 늦게 웃고 있었다. 화가가 본 게 누구였는지는 알 수 없었다.\n\n' +
      '감찰관들은 해방회 사람을 하루에 하나씩 끌어냈다. 그리고 광장에 방을 붙였다. 「리세트가 스스로 나오면 나머지는 놓아준다.」',
    choices: [
      { text: '지하실 깊은 곳에 숨어 세 줄을 쓸 밤을 기다린다', effects: { traits: { suspicion: 5, ambition: 3 }, toll: 4 }, result: '{name:은} 저수조 맨 밑 칸에 숨었다. 손바닥의 세 줄이 밤마다 뜨거워졌다. 이제 정말 써야 할 때였다.' },
      { text: '{love}의 작업장에 숨는다', when: { flags: ['rs_love'] }, effects: { traits: { impulse: 3, devotion: 3 }, toll: 4 }, result: '{love:은} 아무것도 묻지 않고 사다리 부품 더미 뒤에 자리를 만들어 주었다. 밤마다 낮은 목소리로 노래했다. 감찰관의 발소리가 들리면 노래가 멈췄다.' },
      { text: '방대로 광장에 나간다', hint: '돌이킬 수 없다', effects: { ending: 'risette_hanged' } },
    ],
  },
  {
    id: 'rs_three_lines',
    era: R,
    stage: ['youngAdult', 'midlife'],
    forced: true,
    when: { ageMin: 33, flags: ['rs_founded'] },
    spectacle: { art: 'risette_mirror', tone: 'doom', title: '세 줄의 밤', sub: '혈서 세 줄을, 한 문장으로' },
    text:
      '그날 밤 {name:은} 저수조 바닥에 계약서를 펼쳤다. 등불 하나, 바늘 하나. 손바닥의 세 줄이 맥박처럼 뛰었다. 위에서 감찰관들의 발소리가 사다리를 타고 내려오고 있었다.\n\n' +
      '등불 아래 그림자가 {name}의 맞은편에 앉았다. 처음으로 반 박자 늦지 않게, 똑같이 무릎을 꿇었다. "써. 기다릴게." {name:은} 바늘로 손가락을 찔렀다. 첫 단어는 정해져 있었다. 「나를 놓아라.」',
    abandonedText:
      '그날 밤 {name:은} 저수조 바닥에 계약서를 펼쳤다. 그림자는 오래전에 떠났지만 계약서는 남아 있었다. 손바닥의 세 줄이 맥박처럼 뛰었다. 위에서 감찰관들의 발소리가 내려오고 있었다. 첫 단어는 정해져 있었다. 「나를 놓아라.」',
    choices: [
      { text: '"나를 놓아라. 너도 이제 자유다."', hint: '돌이킬 수 없다', effects: { ending: 'risette_swap' } },
      {
        text: '"나를 놓아라. 누구도 내 자리에 서지 마라. 빈자리로 남겨 두어라."',
        when: { flags: ['rs_clause_known'] },
        hint: '돌이킬 수 없다',
        effects: { ending: 'risette_empty' },
        result: '마지막 획을 긋는 동안 그림자가 {name}의 손을 보고 있었다. 가만히. 따라 쓰지 않고.',
        risk: { by: 'dominance', chance: 0.35, effects: { ending: 'risette_swap' }, result: '마지막 획을 긋는 순간 등불이 흔들렸다. 손이 반 박자 늦게 움직였다. 아니, 그림자의 손이 반 박자 빨랐다. 종이 위에 남은 문장은 이랬다. "나를 놓아라. 누구도 내 자리에 서지 마라. 빈자리로 남겨 두어라. 다만 거울은 늘 좌우를 바꾼다."' },
      },
      { text: '피를 멈추고 계약서를 {love:에게} 넘긴 뒤, 문을 막으러 간다', when: { flags: ['rs_love'] }, hint: '돌이킬 수 없다', effects: { ending: 'risette_hanged' } },
      { text: '피를 멈추고 문을 막으러 간다. 동료들이 달아날 시간을 번다', when: { notFlags: ['rs_love'] }, hint: '돌이킬 수 없다', effects: { ending: 'risette_hanged' } },
    ],
  },

  // ── 지금의 생에 나오는 귀띔과 메아리 (era 없음) ────────────────
  {
    id: 'w_risette_wall',
    stage: ['youth', 'youngAdult'],
    when: { ageMin: 13, notFlags: ['world_risette_swap', 'world_risette_empty', 'world_risette_hanged'] },
    weight: 6,
    text: '우물 맨 아래 버려진 저수조 벽에 숯으로 쓴 이름이 하나 있었다. 「리세트」. 그 둘레로 붉은 실 수백 가닥이 못에 묶여 있었다. 지나가던 우물 노파가 손목을 감추며 말했다. "그 이름은 아이한테 붙이는 게 아니다. 붙이면 장부가 그 아이를 백 년 전 그 밤으로 데려가."',
    choices: [
      { text: '실 한 가닥을 못에 묶는다', effects: { traits: { compassion: 2, devotion: 2 } }, result: '실을 묶는 순간 벽의 이름 아래 그림자가 하나 비쳤다. 내 그림자가 아니었다. 반 박자 늦게, 그것도 실을 묶는 시늉을 했다.' },
      { text: '"백 년 전 그 밤에 무슨 일이 있었는데요?"', effects: { traits: { suspicion: 3 } }, result: '"세 줄을 썼지." 노파가 말했다. "무엇을 썼는지는 아무도 몰라. 그래서 다들 자기가 듣고 싶은 걸 믿는 거다."' },
    ],
  },
  {
    id: 'w_risette_feet',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { flags: ['world_risette_swap', 'lib_1'] },
    weight: 30,
    text: '해방회 지하실, 늙은 사제가 실을 나눠 주고 있었다. 사제의 그림자는 하나뿐이었다. 그런데 등불이 흔들릴 때마다 그 발밑에 아주 옅은 그림자가 하나 더 비쳤다. 여자의 모습이었다. 실이 감긴 손목을 사제 쪽으로 뻗고 있었다.',
    choices: [
      { text: '그 옅은 그림자에게 손을 내민다', effects: { traits: { compassion: 4, suspicion: 3 } }, result: '옅은 그림자가 고개를 들었다. 반 박자 늦게. 사제가 등불을 들어 올리자 그것은 사라졌다. "보았구나." 사제가 웃었다. "그 아이는 아직 내 발밑에 있다. 백 년째."' },
      { text: '못 본 척 실을 받는다', effects: { traits: { cold: 3 } }, result: '실은 차가웠다. 손목에 감는 동안 누가 귓가에 속삭였다. "읽어. 맨 아랫줄까지."' },
    ],
  },
  {
    id: 'w_risette_grave',
    stage: ['childhood', 'youth', 'youngAdult'],
    when: { flags: ['world_risette_empty'], ageMin: 8 },
    weight: 14,
    text: '우물 가장자리에 작은 비석이 있다. 이름 대신 「빈자리」라고만 새겨져 있다. 해방회 사람들은 해마다 그 앞에서 실을 끊어 나눠 감는다. 그들의 그림자는 모두 둘이다. 사제가 말했다. "우리는 끊는 법을 가르치지 않는다. 끊은 뒤의 추위를 함께 견디는 법을 가르치지."',
    choices: [
      { text: '실 한 마디를 받아 감는다', effects: { traits: { devotion: 3, compassion: 2 } }, result: '실은 따뜻했다. 백 년 동안 수만 개의 손목을 거친 실이었다.' },
      { text: '"빈자리는 정말 추워요?"', effects: { traits: { suspicion: 3 } }, result: '사제는 비석을 쓰다듬었다. "춥지. 그래도 그건 자기 추위다. 누가 대신 서 있는 따뜻함보다는 낫다고, 그분은 그렇게 썼다."' },
    ],
  },
  {
    id: 'w_risette_gallows',
    stage: ['childhood', 'youth', 'youngAdult'],
    when: { flags: ['world_risette_hanged'], ageMin: 8 },
    weight: 14,
    text: '우물 가장자리에 썩어 가는 교수대 기둥 하나가 서 있다. 아무도 치우지 않는다. 기둥에는 붉은 실이 셀 수 없이 묶여 있다. 백 년 전 리세트가 저기 매달렸다고, 아니 그날 밤 사라졌다고, 아니 지금도 해방회를 이끈다고, 우물 사람들은 저마다 다르게 말한다.',
    choices: [
      { text: '기둥에 실을 묶는다', effects: { traits: { devotion: 3 } }, result: '실을 묶자 기둥이 아주 조금 따뜻했다. 마치 누가 방금까지 기대어 있었던 것처럼.' },
      { text: '"진짜는 뭔데요?"', effects: { traits: { suspicion: 3, impulse: 2 } }, result: '"아무도 몰라." 할아버지가 말했다. "그래서 다들 끊을 수 있다고 믿는 거다. 확인한 사람이 없으니까."' },
    ],
  },
];

export const RISETTE_FILLERS: FillerDef[] = [
  { era: R, text: '사다리가 삐걱거렸다. 우물에서는 그 소리로 누가 오르내리는지 안다.' },
  { era: R, text: '등불을 옮길 때마다 그림자가 반 박자 늦게 따라왔다.' },
  { era: R, text: '위에서 빵 부스러기가 떨어졌다. 회랑 사람들은 그게 은총인 줄 안다.' },
  { era: R, stage: 'childhood', text: '어머니가 사다리 매듭을 지으며 노래했다. 붉은 실이 손끝에서 춤을 췄다.' },
  { era: R, stage: 'childhood', text: '물웅덩이에 비친 얼굴이 먼저 웃었다. {name:은} 따라 웃었다.' },
  { era: R, stage: 'childhood', text: '동지가 가까워지자 우물 사람들이 문틈을 헝겊으로 막았다.' },
  { era: R, stage: 'youth', text: '보관소의 먼지는 피 냄새가 났다. 오래된 혈서들 때문이었다.' },
  { era: R, stage: 'youth', text: '서기들은 심부름꾼의 그림자를 쳐다보지 않았다. 볼 필요가 없는 것이었다.' },
  { era: R, stage: 'youth', when: { flags: ['rs_friend_hollow'] }, text: '셋째 사다리 집 위층 창가에 이불을 두른 그림자가 보였다. 하나뿐인 그림자였다.' },
  { era: R, stage: ['youngAdult', 'midlife'], when: { flags: ['rs_founded'] }, text: '지하실의 실이 또 줄었다. 손목이 또 늘었다.' },
  { era: R, stage: ['youngAdult', 'midlife'], when: { flags: ['rs_founded'] }, text: '누군가 우물 벽에 숯으로 「리세트」라고 썼다. 다음 날 근위병이 지웠고, 그다음 날 또 쓰여 있었다.' },
  { era: R, stage: ['youngAdult', 'midlife'], when: { flags: ['rs_founded'] }, text: '감찰관의 등불이 사다리 꼭대기에서 오래 머물다 돌아갔다.' },
  { era: R, when: { flags: ['rs_mirror_leads'] }, text: '사람들은 요즘 {name:을} 더 좋아했다. 밤의 {name:을}.' },
  { era: R, when: { flags: ['rs_love'] }, text: '어디선가 {love:이} 사다리를 두드리며 노래했다. 그림자가 박자를 맞췄다. 반 박자 늦게.' },
  { era: R, when: { flags: ['rs_rival_turned'] }, text: '사다리 중간에 감찰관 휘장이 걸려 있었다. 이번 주는 안전하다는 뜻이었다.' },
  { era: R, when: { flags: ['rs_clause_known'] }, text: '{name:은} 손바닥을 보며 계약서의 맨 아랫줄을 되뇌었다. 빈자리로 남겨 두어라.' },
];
