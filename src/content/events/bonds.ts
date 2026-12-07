// 다시 만나는 사람들({friend} 소꿉친구, {rival} 맞수, {love} 마음이 가는 사람),
// 지난 생과 물려받은 그림자, 누적된 도시 상태(world_*), 중층의 삶, 상층에서 본 봉기.
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const bonds: EventDef[] = [
  // ── 다시 만나는 사람들
  {
    id: 'n_friend_meet',
    stage: 'childhood',
    forced: true, // 소꿉친구는 모든 생에 있다: 뒤의 계단 약속·한밤의 부탁·마지막 계단 장면이 여기서 이어진다
    when: { ageMin: 5 }, // 단짝의 첫 대가(lives.ts c_first_toll_friend, 6세)보다 먼저 만난다
    text: '같은 골목의 {friend:과} 처음 말을 텄다. {friend:은} {name}의 그림자가 둘인 걸 보고도 도망치지 않은 첫 번째 아이였다.',
    choices: [
      { text: '매일 같이 논다', hint: HINT, effects: { traits: { devotion: 4, compassion: 2 }, flags: ['friend_close'] }, result: '해가 질 때까지 둘은 골목을 쏘다녔다. {contractor:은} 그 아이를 오래 지켜보았다.' },
      { text: '그림자로 겁을 준다', effects: { traits: { impulse: 4, compassion: -3 }, flags: ['scared_friend'] }, result: '{friend:은} 울면서 달아났다. 다음 날 다시 왔다. 그런 아이였다.' },
    ],
  },
  {
    id: 'n_friend_grateful',
    stage: ['midlife', 'elder'],
    when: { flags: ['inspector_watch'] }, // 소년기에 감찰관 앞에서 친구를 감쌌다
    weight: 30,
    text: '오래전 감찰관 앞에서 감싸 주었던 {friend:이} 찾아왔다. 머리가 희끗했다. "그때 빚을 갚으러 왔어."',
    choices: [
      { text: '빚 같은 건 없다고 말한다', hint: HINT, effects: { traits: { compassion: 4, ambition: -3 }, affinity: -3 }, result: '{friend:은} 웃었다. 그리고 {name}의 대가 한 줄을 대신 짊어지고 갔다. 묻지도 않고.' },
      { text: '도움을 받는다', effects: { traits: { devotion: 3 }, toll: -8 }, result: '{friend}의 계약체가 {name}의 장부에서 한 줄을 지웠다. 그 대가로 {friend:이} 무엇을 잃었는지는 끝내 말해 주지 않았다.' },
    ],
  },
  {
    id: 'n_friend_bitter',
    stage: ['youngAdult', 'midlife'],
    when: { any: [{ flags: ['informer'] }, { flags: ['friend_taken'] }] }, // 밀고했거나, 모른 척해서 끌려가게 두었다
    weight: 30,
    text: '계약소 감옥에서 {friend:이} 나왔다. 그리고 곧장 {name}의 집 앞에 섰다. 그림자가 하나뿐이었다. 감옥에서 계약체를 빼앗긴 것이다.',
    choices: [
      { text: '무릎 꿇고 사과한다', hint: HINT, effects: { traits: { compassion: 5, devotion: 3 }, flags: ['friend_gone'] }, result: '{friend:은} 오래 내려다보다가 돌아섰다. 용서는 아니었다. 다만 그날 이후 다시 오지 않았다.' },
      { text: '문을 닫는다', effects: { traits: { cold: 4, devotion: -4 }, flags: ['friend_gone'] }, result: '문 너머에서 아무 소리도 나지 않았다. 다음 날 아침, 문간에 재 한 줌이 놓여 있었다.' },
      { text: '{contractor}에게 처리하게 한다', effects: { traits: { cold: 6, compassion: -5 }, affinity: 6, flags: ['blood_on_hands', 'friend_gone'] }, result: '그날 밤 이후 {friend}의 이름은 어떤 장부에도 남지 않았다.' },
    ],
  },
  {
    id: 'n_rival_returns',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['met_rival'] }, // 어릴 적 맞수로 소개된 뒤에만
    weight: 14,
    text: '오랜 맞수 {rival:이} 다시 나타났다. 이번에는 계약소의 인장을 단 사람으로. {name}의 장부를 심사하는 자리였다.',
    choices: [
      { text: '고개를 숙인다', effects: { traits: { ambition: -5 } }, result: '{rival:은} 장부에 아무 표시도 하지 않았다. 그게 더 굴욕적이었다.' },
      { text: '정면으로 맞선다', effects: { traits: { impulse: 5, ambition: 3 }, toll: 4 }, result: '심사는 불합격이었다. {rival:은} 나가면서 작게 말했다. "그래, 그래야 너지."' },
      { text: '옛날처럼 술 한잔하자고 한다', hint: HINT, effects: { traits: { compassion: 4, suspicion: -4 }, flags: ['rival_friend'] }, result: '둘은 골목 끝 선술집에서 새벽까지 마셨다. 누가 이겼었는지는 둘 다 기억하지 못했다.' },
    ],
  },
  {
    id: 'n_love_last',
    stage: 'elder',
    when: { flags: ['met_love'], any: [{ flags: ['lover'] }, { flags: ['partner'] }, { flags: ['eloped'] }] },
    weight: 30,
    text: '{love:이} 먼저 떠났다. 마지막 날 {love:은} {name}의 그림자 둘을 번갈아 쓰다듬으며 말했다. "둘 다 고마웠어."',
    choices: [
      { text: '곁을 지킨다', hint: HINT, effects: { traits: { devotion: 6 } }, result: '등불이 꺼질 때까지 손을 놓지 않았다. {contractor:은} 그날 아무것도 가져가지 않았다.' },
      { text: '{love}의 수첩을 펼친다', when: { flags: ['love_knows'] }, effects: { traits: { devotion: 5, compassion: 3 } }, result: '수첩에는 {name:이} 계약체에게 내준 것들이 {love}의 글씨로 빼곡했다. 잊어버린 노래의 첫 소절, 어머니가 끓이던 국 맛, 처음 만난 날의 날씨. 마지막 장에는 이렇게 적혀 있었다. "잊어도 돼. 내가 대신 기억해 둘게."' },
      { text: '식탁에서 한 약속을 지킨다', when: { flags: ['love_promise'] }, effects: { traits: { devotion: 6 }, affinity: 3 }, result: '"끝까지 옆에 있겠다"던 그 말대로, {name:은} 마지막 숨까지 {love}의 손을 놓지 않았다. {contractor:은} 장부에서 그 약속이 적힌 줄을 찾아 조용히 선을 그었다. 지켜진 약속이었다.' },
      { text: '{contractor}에게 데려가지 말라고 빈다', effects: { traits: { devotion: 4 }, affinity: 5, dominance: -10, toll: 8 }, result: '{contractor:은} 고개를 저었다. {say:not_mine} 처음으로 미안한 목소리였다.' },
    ],
  },

  // ── 관계가 깊어지는 순간들: 만남과 마지막 장면 사이. 여기서 고른 것이 마지막 장면의 선택지로 돌아온다
  {
    id: 'n_friend_stairs',
    stage: 'youth',
    when: { flags: ['met_friend'], notFlags: ['lost_friend', 'friend_taken', 'informer'] },
    weight: 40,
    text:
      '골목 끝 계단은 {friend:과} {name}의 자리였다. 열두 살 여름, 해가 다 지도록 거기 앉아 있다가 {friend:이} 불쑥 말했다.\n\n' +
      '"어른이 되면 너는 회랑으로 올라가고, 나는 우물로 내려갈지도 몰라. 등급이 다르면 그렇게 된대."',
    choices: [
      { text: '"그래도 이 계단에서 다시 만나자."', hint: HINT, effects: { traits: { devotion: 5, compassion: 2 }, flags: ['friend_promise'] }, result: '{friend:은} 새끼손가락을 내밀었다. 둘은 손가락을 건 채 계단 몇 번째 칸인지까지 정했다. 아래에서 일곱 번째. {contractor:은} 그 약속을 하찮다는 듯 쳐다보았지만, 끝까지 듣고 있었다.' },
      { text: '"그럼 나는 꼭 위로 올라갈 거야."', effects: { traits: { ambition: 5 } }, result: '{friend:은} 잠깐 말이 없다가 웃었다. "그래. 올라가면 나 잊지 마." 그 웃음이 조금 늦게 나왔다는 걸 {name:은} 한참 뒤에야 알았다.' },
      { text: '{contractor}에게 정말 그렇게 되는지 묻는다', effects: { traits: { suspicion: 3 }, affinity: 3 }, result: '{contractor:은} {friend}의 그림자를 한 번 훑어보고 말했다. "저 아이 계약체는 작다. 장부는 공평하지 않다." {name:은} 그 말을 {friend}에게 전하지 않았다.' },
    ],
  },
  {
    id: 'n_friend_night',
    stage: 'youngAdult',
    when: { flags: ['met_friend'], notFlags: ['lost_friend', 'friend_gone', 'informer'] },
    weight: 34,
    text:
      '한밤중에 {friend:이} 문을 두드렸다. 눈이 벌겠다.\n\n' +
      '"계약체가 대가로 우리 엄마 얼굴을 가져갔어. 아무리 떠올리려 해도 안 돼. 목소리는 남았는데, 얼굴이 없어."',
    choices: [
      { text: '밤새 어머니 이야기를 들어 준다', hint: HINT, effects: { traits: { compassion: 5, devotion: 3 }, flags: ['friend_trust'] }, result: '{friend:은} 어머니가 어떤 사람이었는지 하나씩 말했다. 웃을 때 왼쪽 눈이 먼저 감기던 것, 국에 꼭 파를 너무 많이 넣던 것. {name:은} 그걸 전부 외워 두었다. 언젠가 {friend:이} 그것마저 잃으면 대신 말해 줄 수 있도록.' },
      { text: '{contractor}에게 되찾을 방법을 묻는다', effects: { traits: { devotion: 5 }, toll: 6, lose: '어린 날의 여름 하나', flags: ['summer_traded'] }, result: '{contractor:은} 한참 생각하다 말했다. "가져간 걸 돌려줄 수는 없다. 다만 네 기억 하나와 바꿔 줄 수는 있지." {name:은} 열두 살 여름 하나를 내주었다. 다음 날 {friend:은} 어머니 얼굴을 되찾았다. {name:은} 그 여름에 무슨 일이 있었는지 다시는 떠올리지 못했다.' },
      { text: '"하이델 사람은 다 그렇게 살아."', effects: { traits: { cold: 4, devotion: -3 } }, result: '{friend:은} 고개를 끄덕이고 돌아갔다. 틀린 말은 아니었다. 그 뒤로 {friend:은} 힘든 일을 {name}에게 말하지 않았다.' },
    ],
  },
  {
    id: 'n_love_notice',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['lover'], ageMin: 22 },
    weight: 26,
    text:
      '{love:이} 아침 식탁 건너편에서 {name}의 얼굴을 오래 들여다보았다.\n\n' +
      '"요즘 너, 웃을 때 반 박자 늦어. 어제는 내가 좋아하는 노래 제목도 몰랐고. 그 그림자가 또 뭘 가져간 거야?"',
    choices: [
      { text: '잃은 것을 솔직히 말한다', hint: HINT, effects: { traits: { devotion: 5, suspicion: -4 }, flags: ['love_knows'] }, result: '{name:은} 계약체가 가져간 것들을 하나씩 말했다. {love:은} 울지 않았다. 대신 그날부터 작은 수첩을 들고 다니며, {name:이} 잊어버린 것들을 대신 적기 시작했다.' },
      { text: '"아무것도 아니야." 웃어넘긴다', effects: { traits: { suspicion: 4 } }, result: '{love:은} 더 묻지 않았다. 다만 그날 밤, 등을 돌리고 누운 {love}의 어깨가 오래 깨어 있었다.' },
      { text: '{contractor}가 대신 대답하게 둔다', effects: { affinity: 4, traits: { cold: 3 } }, result: '그림자가 벽에서 일어나 말했다. "이 사람이 잃은 건 별것 아니다. 아직은." {love:은} 그날 처음으로 {name}의 그림자를 무서워했다.' },
    ],
  },
  {
    id: 'n_love_table',
    stage: 'midlife',
    when: { any: [{ flags: ['lover'] }, { flags: ['partner'] }], flags: ['met_love'], ageMin: 36 },
    weight: 26,
    text:
      '저녁 식탁에서 {love:이} 숟가락을 내려놓고 물었다. "정산의 날이 오면, 너는 어떻게 돼?"\n\n' +
      '하이델 사람이면 누구나 아는 날이었다. 계약체가 마지막 장부를 펼치고, 평생 미뤄 둔 대가를 받아 가는 날. 둘은 그 이야기를 한 번도 꺼낸 적이 없었다.',
    choices: [
      { text: '"끝까지 네 옆에 있을 방법을 찾을게."', hint: HINT, effects: { traits: { devotion: 6 }, flags: ['love_promise'] }, result: '{love:은} 대답 대신 식탁 위로 손을 뻗어 {name}의 손을 오래 잡고 있었다. {contractor:은} 그 약속을 장부 한쪽에 적어 두었다. 지켜지는지 보겠다는 듯이.' },
      { text: '"그날이 오면 나를 잊어 줘."', effects: { traits: { cold: 3, compassion: 2 } }, result: '{love:은} 접시를 거칠게 내려놓았다. "그건 네가 정할 일이 아니야." 둘은 처음으로 크게 다퉜다. 그리고 다툰 채로, 같은 이불을 덮고 잤다.' },
      { text: '대답을 피한다', effects: { traits: { suspicion: 3 } }, result: '{love:은} 더 묻지 않았다. 묻지 않은 게 아니라, 물을 수 없게 된 거였다. 그날 저녁 국은 끝까지 식어 있었다.' },
    ],
  },

  // ── 지난 생 / 물려받은 그림자
  {
    id: 'p_inherited',
    stage: 'childhood',
    forced: true,
    when: { flags: ['inherited'], ageMin: 5 },
    text:
      '{contractor:은} 이 아이를 처음 보는 것이 아니었다. {pastName}의 마지막 숨과 함께 건너온 그림자였다.\n\n' +
      '밤마다 그것은 {pastName}의 이야기를 들려주었다. 듣다 보면, 그게 꼭 자기 기억 같았다.',
    choices: [
      { text: '{pastName}처럼 살겠다', effects: { traits: { devotion: 5 }, affinity: 6 }, result: '{contractor:은} 만족스러워했다. 그 만족이 조금 무서웠다.' },
      { text: '{pastName}과는 다르게 살겠다', hint: HINT, effects: { traits: { ambition: 4, devotion: -3 }, dominance: 8 }, result: '{contractor:은} 한참 말이 없다가 웃었다. "{pastName}도 똑같은 말을 했지."' },
    ],
  },
  {
    id: 'p_past_echo',
    stage: ['youth', 'youngAdult'],
    when: { flags: ['has_past'], notFlags: ['inherited'] },
    weight: 18,
    text: '골목에서 낯선 노인이 {name:을} 붙잡았다. "{pastName}? 아니지, 그 사람은 오래전에…" 노인의 그림자 속에서 {pastContractor:이} 고개를 들었다. 어딘가 낯이 익었다.',
    choices: [
      { text: '{pastName}에 대해 묻는다', hint: HINT, effects: { traits: { suspicion: 4, devotion: 2 }, flags: ['knows_past'] }, result: '노인은 {pastName}의 이야기를 들려주었다. 듣는 내내 {contractor:은} 이상하게 조용했다.' },
      { text: '모른 척 지나친다', effects: { traits: { devotion: -3 } }, result: '등 뒤에서 {pastContractor:이} 오래 쳐다보았다. 지난 생에 키운 것은, 이번 생을 기억하고 있었다.' },
    ],
  },

  // ── 누적된 도시 상태 (지난 생들이 남긴 것)
  {
    id: 'w_rebuilt_city',
    stage: 'childhood',
    forced: true,
    when: { flags: ['world_ruined'], ageMin: 6 },
    text: '하이델은 반쯤 무너진 채 다시 세워지고 있었다. 어른들은 봉인이 부서지던 날을 입에 올리지 않았다. 아이들은 부서진 첨탑 위에서 놀았다.',
    effects: { traits: { suspicion: 3, compassion: 2 } },
  },
  // ── 천 년 전의 메아리 (비밀 이름으로 산 생이 남긴 것)
  {
    id: 'w_first_pact',
    stage: 'childhood',
    when: { flags: ['world_first_pact'], ageMin: 7 },
    weight: 14,
    text: '학당 선생이 칠판에 "하이델"이라고 썼다. "이 도시의 이름은 원래 한 사람의 이름이었다. 천 년 전, 칼데온이 무너지던 날 처음으로 계약서에 피를 묻힌 사람." 아이들은 하품을 했다. {name:은} 그 이름에서 눈을 뗄 수 없었다.',
    choices: [
      { text: '그 사람의 그림자는 몇 개였냐고 묻는다', effects: { traits: { suspicion: 3, ambition: 2 } }, result: '선생이 분필을 떨어뜨렸다. "…그런 건 책에 없다." 그날 수업은 일찍 끝났다.' },
      { text: '공책 귀퉁이에 그 이름을 따라 쓴다', effects: { traits: { devotion: 3 }, affinity: 3 }, result: '발밑에서 무언가가 아주 오래된 이름을 알아본 듯 조용해졌다.' },
    ],
  },
  {
    id: 'w_well_eye',
    stage: ['youth', 'youngAdult'],
    when: { flags: ['world_well_eye'] },
    weight: 14,
    text: '이름 없는 우물 가장자리에 서면 누구나 같은 느낌을 받는다고 했다. 바닥에서 누군가 올려다보고 있다는 느낌. 천 년째 감기지 않는 눈 하나.',
    choices: [
      { text: '눈을 마주 본다', effects: { traits: { impulse: 3, cold: 2 }, dominance: 4 }, result: '눈이 한 번 깜박였다. 천 년 만에 처음이라고, 우물지기 노인이 덜덜 떨며 말했다.' },
      { text: '등을 돌리고 걷는다', effects: { traits: { suspicion: 3 } }, result: '등 뒤에서 아주 낮은 목소리가 이름을 불렀다. {name}의 이름이 아니었다. 하이델.' },
    ],
  },
  {
    id: 'w_kaldeon',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { flags: ['world_kaldeon'] },
    weight: 14,
    text: '하수로 공사 중에 땅 밑에서 검게 탄 성문 하나가 나왔다. 글자가 반쯤 지워진 현판에 "칼데온"이라고 적혀 있었다. 성문 안쪽에는 그림자 모양으로 그을린 자국이 수백 개 남아 있었다.',
    choices: [
      { text: '그을린 자국 하나를 손으로 짚어 본다', effects: { traits: { compassion: 4 }, toll: 2 }, result: '돌이 차가웠다. 그날 밤 꿈에서 {name:은} 천 년 전 사람들이 마지막으로 외친 말을 들었다. 아무도 살려 달라고 하지 않았다. 모두 한 사람의 이름을 불렀다.' },
      { text: '서둘러 흙을 다시 덮자고 한다', effects: { traits: { cold: 3, suspicion: 2 } }, result: '공사장 감독이 고개를 끄덕였다. 어떤 문은 다시 열지 않는 편이 낫다.' },
    ],
  },
  {
    id: 'w_nameless_seal',
    stage: ['youth', 'youngAdult'],
    when: { flags: ['world_sealed'] },
    weight: 16,
    text: '우물 바닥, 이름 없는 봉인 앞에 등불이 줄지어 켜져 있었다. 언젠가 누군가 스스로 봉인이 되어 도시를 구했다고 했다.',
    choices: [
      { text: '등불 하나를 보탠다', hint: HINT, effects: { traits: { compassion: 4, devotion: 3 } }, result: '봉인이 아주 희미하게 따뜻해졌다. 기분 탓이었을 것이다.' },
      { text: '봉인을 오래 들여다본다', effects: { traits: { suspicion: 4 }, flags: ['seal_study'] }, result: '봉인의 무늬가 손바닥의 혈서와 닮아 있었다.' },
    ],
  },
  {
    id: 'w_severance_spreads',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['world_severance'], notFlags: ['faction_severance'] },
    weight: 16,
    text: '언젠가 계약 하나가 끊어진 뒤로, 해방회는 더 이상 지하에 숨지 않았다. 광장에서 공공연히 실을 나눠 주고 있었다.',
    choices: [
      { text: '실 한 가닥을 받는다', effects: { traits: { suspicion: 4 }, flags: ['faction_severance'] }, result: '실은 생각보다 질겼다. 끊으려면, 정산의 날까지 혈서 한 줄은 남겨 둬야 한다고 했다.' },
      { text: '감찰관에게 알린다', effects: { traits: { ambition: 4, compassion: -3 } }, result: '광장은 하루 만에 비었다. 다음 날 다른 광장이 찼다.' },
    ],
  },
  {
    id: 'w_old_king',
    stage: ['youth', 'youngAdult', 'midlife'],
    when: { flags: ['world_throne'] },
    weight: 12,
    text: '동전마다 지난 왕의 얼굴이 새겨져 있었다. 골목 출신이었다는 소문도, 계약체를 꿇렸다는 소문도 있었다. 사람들은 그 얼굴로 빵을 샀다.',
    effects: { traits: { ambition: 4 } },
  },

  // ── 중층의 삶 (계약소 서기 · 감정관 가문)
  {
    id: 'r_forged_contract',
    stage: ['youngAdult', 'midlife'],
    when: { rankMin: 6, rankMax: 9 },
    weight: 16,
    text: '늦은 밤, 회랑의 하인이 서류 한 장을 내밀었다. 우물 사람 하나의 계약서. 대가 항목에 한 줄만 더 적어 달라고 했다. "주인님의 대가를 그쪽으로 옮기는 것뿐이오."',
    choices: [
      { text: '적어 준다', effects: { traits: { cold: 5, ambition: 4 }, rank: 1 }, result: '펜은 가벼웠다. 다음 달, 우물에서 장례가 하나 있었다는 소식을 들었다.' },
      { text: '거절한다', hint: HINT, effects: { traits: { compassion: 4, ambition: -3 }, flags: ['marked_by_court'] }, result: '하인은 서류를 거두며 {name}의 이름을 천천히 발음했다. 외워 두겠다는 듯이.' },
      { text: '적는 척하고 원래 문장을 남긴다', effects: { traits: { suspicion: 5, impulse: 2 } }, result: '회랑은 석 달 뒤에야 알아챘다. 그때 {name:은} 이미 다른 부서에 있었다.' },
    ],
  },
  {
    id: 'r_noble_child',
    stage: ['youngAdult', 'midlife'],
    when: { rankMin: 8, rankMax: 9 }, // 감정은 감정관·감찰관 가문의 일 (서기·징수관이 맡으면 어색하다)
    weight: 16,
    text: '대가문의 아이 감정을 맡았다. 유리판의 핏방울은 분명 하등급이었다. 아이의 아버지가 감정실 밖에서 기다리고 있었다.',
    choices: [
      { text: '있는 그대로 적는다', hint: HINT, effects: { traits: { suspicion: 4, cold: 3 }, rank: -2, toll: 6, flags: ['noble_enemy'] }, result: '아버지는 아무 말도 하지 않았다. 사흘 뒤, 회랑의 감찰관이 {name}의 장부를 모두 압수했다. 죄목은 "감정 위조". 증거는 없었지만, 필요하지도 않았다. {name:은} 계약소에서 쫓겨났고, 가족은 그날 밤 짐을 싸서 계단을 내려갔다. 그 가문의 문장은 이후 {name}의 이름이 나오는 모든 서류에 먼저 찍혀 있었다.' },
      { text: '상등급이라고 적는다', effects: { traits: { ambition: 5, devotion: -3 }, rank: 1, flags: ['owed_favor'] }, result: '아이는 웃었고, 아버지는 고개를 끄덕였다. {name}의 책상이 한 층 위로 옮겨졌다.' },
      { text: '아이에게만 진짜 등급을 알려 준다', effects: { traits: { compassion: 5 } }, result: '아이는 오래 울었다. 그리고 몇 년 뒤, 감정관이 되겠다며 계약소 문을 두드렸다.' },
    ],
  },
  {
    id: 'r_seized_auction',
    stage: ['midlife', 'elder'],
    when: { rankMin: 6, rankMax: 9 },
    weight: 14,
    text: '빚을 못 갚은 자들에게서 떼어 낸 계약체들이 경매에 나왔다. 장부를 맡은 것은 {name:이었}다. 우리 안에서 그림자들이 웅크리고 있었다.',
    choices: [
      { text: '경매를 진행한다', effects: { traits: { cold: 5, compassion: -4 } }, result: '가장 비싸게 팔린 것은 아이의 계약체였다. 낙찰가는 장부 맨 아래에 정확히 적혔다.' },
      { text: '한 마리를 몰래 풀어 준다', hint: HINT, effects: { traits: { compassion: 5, impulse: 3 }, toll: 4 }, result: '그림자 하나가 우물 쪽으로 달아났다. 장부의 숫자 하나를 고쳐 쓰는 데 밤을 새웠다.' },
      { text: '장부를 조작해 한몫 챙긴다', effects: { traits: { ambition: 5, suspicion: 2 }, rank: 1 }, result: '아무도 장부를 다시 세지 않았다. 계약소에서는 늘 그랬다.' },
    ],
  },

  // ── 상층에서 본 봉기
  {
    id: 'u_uprising_balcony',
    stage: 'midlife',
    when: { rankMin: 10 },
    weight: 16,
    text: '발코니에서 내려다보니 재의 골목이 타고 있었다. 하층민들이 계약소 문에 불을 붙였다는 전갈이 왔다. 의회가 {family}에게 진압을 맡겼다.',
    choices: [
      { text: '계약체들을 내려보낸다', effects: { traits: { cold: 6, ambition: 3 }, affinity: 4 }, result: '불은 하룻밤 만에 꺼졌다. 연기 냄새는 회랑까지 올라오지 않았다. 그게 회랑의 방식이었다.' },
      { text: '골목의 요구를 의회에 올린다', hint: HINT, effects: { traits: { compassion: 5, ambition: -3 }, flags: ['council_enemy'] }, result: '그림자세가 절반으로 줄었다. 의회의 몇몇은 그날부터 {name}에게 인사하지 않았다.' },
      { text: '문을 닫고 연회를 계속한다', effects: { traits: { cold: 4, compassion: -4 } }, result: '음악이 연기 냄새를 덮었다. 다음 날 아침, 회랑의 계단 하나가 검게 그을려 있었다.' },
    ],
  },
];
