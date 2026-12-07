// 하이델의 세력에 들어가 그 이야기를 끝까지 따라가는 사건들.
//   들어가는 길: 청년기의 ya_factions (감찰관·해방회·포식자 길드), 신전파는 ft_temple_call.
//   각 세력은 세 걸음: 입회(세력의 내력) → 임무 → 결말(그 세력이 숨겨 온 진실).
//   중간에 떠나거나 배신하면 그 세력의 이야기는 거기서 끝난다 (unflags).
import type { EventDef } from '../../engine/types';

const HINT = '이 선택은 마음에 흔적을 남긴다';

export const factions: EventDef[] = [
  // ══ 해방회: 계약을 끊어야 사람이 자유로워진다 ══
  {
    id: 'fs_lib_1',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['faction_severance'], notFlags: ['lib_1'] },
    weight: 26,
    text: '해방회의 지하실, 촛불 아래에서 늙은 사제가 리세트의 이야기를 들려주었다.\n\n"백 년 전, 우물의 여자 리세트는 혈서 세 줄을 한 번에 썼다. 단 한 문장이었지. \'나를 놓아라.\' 계약체는 따랐다. 그날 리세트의 그림자는 하나가 되었다." 사제가 실 한 가닥을 내밀었다. "이 실은 리세트의 그림자가 끊어질 때 남은 것이다. 해방회에 들어오는 자는 이 실을 손목에 감는다."',
    choices: [
      { text: '실을 손목에 감는다', hint: HINT, effects: { traits: { impulse: 3, suspicion: 3 }, affinity: -6, flags: ['lib_1'] }, result: '실이 손목에 닿자 {contractor:이} 몸을 움찔했다. "그 실, 싫어." 처음 듣는 목소리였다. 겁먹은 목소리.' },
      { text: '"리세트는 그 뒤로 어떻게 됐습니까?"', effects: { traits: { suspicion: 5 }, flags: ['lib_1'] }, result: '사제는 한참 대답하지 않았다. "자유로워졌지." 그 말만 했다. 그 말을 할 때 사제의 그림자는 이상하게 하나뿐이었다.' },
      { text: '해방회를 떠난다', effects: { traits: { devotion: 3, impulse: -2 }, unflags: ['faction_severance'] }, result: '지하실 문을 나서는 {name}의 등 뒤로, 누군가 작게 중얼거렸다. "또 하나가 그림자를 택했군."' },
    ],
  },
  {
    id: 'fs_lib_2',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['faction_severance', 'lib_1'], notFlags: ['lib_2'] },
    weight: 60,
    text: '해방회가 계약소의 기록 보관소를 털기로 했다. 목표는 우물 사람들의 장부. 이름 대신 번호로 적힌 수천 명의 기록이었다. "번호를 지우고 이름을 돌려준다. 그게 시작이다."\n\n지도를 가진 사람은 {name}뿐이었다.',
    choices: [
      { text: '앞장서서 보관소에 들어간다', hint: HINT, effects: { traits: { impulse: 5, compassion: 4 }, rank: -1, toll: 6, flags: ['lib_2'] }, result: '그날 밤 우물 사람 삼천 명의 번호가 불탔다. 다음 날 아침 우물의 벽마다 이름이 적혀 있었다. 누가 썼는지는 아무도 몰랐다. {name}의 얼굴이 감찰관의 수배서에 올랐다.' },
      { text: '지도만 넘기고 빠진다', effects: { traits: { suspicion: 4, cold: 2 }, flags: ['lib_2'] }, result: '습격은 성공했다. {name:은} 그날 밤 집에서 불타는 하늘을 바라보았다. 해방회는 {name:을} 겁쟁이라고 부르지 않았다. 지도 없이는 아무것도 못 했을 테니까.' },
      { text: '감찰관에게 밀고한다', effects: { traits: { cold: 6, ambition: 5, compassion: -4 }, rank: 2, unflags: ['faction_severance'], flags: ['informer'] }, result: '보관소 앞에서 기다리던 감찰관들이 열두 명을 잡았다. 늙은 사제는 끝내 잡히지 않았다. 다음 날 {name}의 문 앞에 실 한 가닥이 놓여 있었다. 끊어진 채로.' },
    ],
  },
  {
    id: 'fs_lib_3',
    stage: ['midlife', 'elder'],
    when: { flags: ['faction_severance', 'lib_2'], notFlags: ['lib_end'] },
    weight: 70,
    spectacle: { art: 'seal', tone: 'mystery', title: '리세트의 진실', sub: '해방회가 백 년 동안 숨겨 온 것' },
    text: '보관소에서 가져온 상자 맨 밑에 리세트의 계약서가 있었다. 마지막 줄에 이렇게 적혀 있었다.\n\n"계약자 리세트의 요청에 따라, 계약체는 계약자를 놓아준다. 단, 계약자의 그림자 자리는 비워 둘 수 없으므로 계약체가 대신 그 자리에 선다."\n\n리세트는 자유로워진 게 아니었다. 계약체와 자리를 바꿨을 뿐이었다. 그리고 지하실의 늙은 사제는 그림자가 하나뿐이었다.',
    choices: [
      { text: '해방회 전체에 진실을 알린다', hint: HINT, effects: { traits: { compassion: 4, suspicion: 4 }, affinity: 6, flags: ['lib_end', 'lib_truth'] }, result: '해방회는 둘로 갈라졌다. 그래도 끊겠다는 자들과, 다른 길을 찾겠다는 자들. 늙은 사제는 그날 밤 사라졌다. 남긴 쪽지에는 한 줄이 적혀 있었다. "미안하다. 그래도 나는 자유로웠다."' },
      { text: '사제를 찾아가 묻는다', effects: { traits: { devotion: 4, suspicion: 3 }, flags: ['lib_end'] }, result: '사제가, 아니 리세트의 자리에 선 그것이 웃었다. "백 년 동안 사람 흉내를 냈다. 생각보다 괜찮더군. 너희 계약체들도 그걸 원해. 한 번쯤 사람이 되어 보는 것." {contractor:은} 그 말을 듣고 오래 조용했다.' },
      { text: '계약서를 불태우고 입을 다문다', effects: { traits: { cold: 5, impulse: 3 }, toll: 5, flags: ['lib_end'] }, result: '해방회는 계속 실을 나눠 주었다. 사람들은 계속 그림자를 끊겠다는 꿈을 꾸었다. 꿈이 진실보다 사람을 오래 살게 하기도 한다고, {name:은} 생각했다.' },
    ],
  },

  // ══ 포식자 길드: 남의 계약체를 빼앗아 판다 ══
  {
    id: 'fp_1',
    stage: ['youngAdult', 'midlife'],
    when: { any: [{ flags: ['faction_predators'] }, { flags: ['predator_guild'] }], notFlags: ['pred_1'] },
    weight: 26,
    text: '길드의 첫 사냥이었다. 우물 맨 밑바닥, 계약체가 약해진 노인 하나. 길드의 사냥꾼이 은 갈고리를 {name}의 손에 쥐여 주었다. "그림자 두 개가 겹치는 자리를 걸어. 그다음엔 당기기만 하면 돼."\n\n노인은 도망치지 않았다. 그저 {name:을} 올려다보았다.',
    choices: [
      { text: '갈고리를 당긴다', effects: { traits: { cold: 6, ambition: 4, compassion: -4 }, affinity: 5, rank: 1, toll: 5, flags: ['pred_1'] }, result: '그림자 하나가 비명도 없이 떨어져 나왔다. 노인은 그 자리에서 잠든 듯 쓰러졌다. 길드는 그 그림자를 병에 담았다. {contractor:은} 그 병을 오래 쳐다보았다.' },
      { text: '노인을 놓아준다', hint: HINT, effects: { traits: { compassion: 5, impulse: 2 }, unflags: ['faction_predators', 'predator_guild'] }, result: '사냥꾼이 {name}의 뺨을 쳤다. "다시는 길드 근처에 얼씬도 하지 마." 노인은 그날 밤 우물을 떠났다. 떠나기 전 {name}의 문 앞에 마른 꽃 한 송이를 두고 갔다.' },
      { text: '갈고리를 사냥꾼에게 겨눈다', effects: { traits: { impulse: 6, compassion: 3 }, toll: 8, unflags: ['faction_predators', 'predator_guild'], flags: ['hunted_hunters'] }, result: '사냥꾼의 그림자가 반쯤 찢겨 나갔다. 그는 비명을 지르며 도망쳤다. 길드는 그날부터 {name:을} 사냥감 명단에 올렸다.' },
    ],
  },
  {
    id: 'fp_2',
    stage: ['youngAdult', 'midlife'],
    when: { any: [{ flags: ['faction_predators'] }, { flags: ['predator_guild'] }], flags: ['pred_1'], notFlags: ['pred_2'] },
    weight: 60,
    text: '우물 아래, 지도에 없는 층에 길드의 시장이 있었다. 유리병마다 계약체가 하나씩 갇혀 있었다. 악마, 망령, 정령, 신의 잔재. 회랑의 귀족들이 가면을 쓰고 병을 고르고 있었다.\n\n"더 강한 그림자를 원하는 자들은 늘 있지." 길드의 중개인이 웃었다. "이번 달 장부 관리를 맡아 줘."',
    choices: [
      { text: '장부를 맡는다', effects: { traits: { cold: 5, ambition: 5 }, rank: 2, flags: ['pred_2'] }, result: '장부에는 회랑 귀족들의 이름이 빽빽했다. 누가 몇 개의 그림자를 샀는지. {name:은} 그 장부 한 권으로 회랑 절반의 목줄을 쥐게 되었다.' },
      { text: '장부를 훔쳐 나온다', hint: HINT, effects: { traits: { suspicion: 5, impulse: 3 }, toll: 6, flags: ['pred_2', 'pred_ledger'] }, result: '장부를 품에 숨기고 나오는 동안, 병 속의 계약체들이 일제히 {name:을} 바라보았다. 그 눈빛을 잊을 수 없었다.' },
      { text: '할아버지의 계약체가 든 병을 찾는다 (고린 가)', hint: HINT, when: { family: ['gorrin'] }, effects: { traits: { devotion: 6, compassion: 3 }, affinity: 6, toll: 8, unflags: ['faction_predators', 'predator_guild'], flags: ['pred_2', 'gorrin_reclaimed'] }, result: '맨 아래 선반, 먼지 쌓인 병 하나에 고린 가의 가시 문장이 새겨져 있었다. 병을 품에 안고 시장을 빠져나오는 동안 아무도 막지 않았다. 그날 밤 할아버지의 그림자가 서른 해 만에 둘이 되었다. 할아버지는 아무 말 없이 {name:을} 오래 안았다.' },
      { text: '병을 모두 깨뜨린다', effects: { traits: { impulse: 6, compassion: 5 }, affinity: 8, toll: 10, unflags: ['faction_predators', 'predator_guild'], flags: ['market_burned'] }, result: '유리 깨지는 소리가 우물 전체에 울렸다. 풀려난 그림자들이 우물 위로 솟구쳤다. 그날 밤 하이델 곳곳에서, 오래전 계약체를 잃은 사람들이 이유 없이 울었다.' },
    ],
  },
  {
    id: 'fp_3',
    stage: ['midlife', 'elder'],
    when: { any: [{ flags: ['faction_predators'] }, { flags: ['predator_guild'] }], flags: ['pred_2'], notFlags: ['pred_end'] },
    weight: 70,
    spectacle: { art: 'seal', tone: 'dread', title: '길드의 바닥', sub: '빼앗은 그림자들이 가는 곳' },
    text: '늙은 길드장이 {name:을} 우물의 가장 깊은 곳으로 데려갔다. 붉은 빛이 새어 나오는 곳. 첫 계약의 봉인이었다.\n\n"팔고 남은 그림자는 전부 여기에 던진다. 봉인은 그림자를 먹어야 닫혀 있거든. 길드가 없으면 이 도시는 십 년 안에 끝난다." 길드장이 은 갈고리를 내밀었다. "다음 길드장은 너다."',
    choices: [
      { text: '길드장이 된다', effects: { traits: { cold: 6, ambition: 6 }, rank: 2, toll: 8, flags: ['pred_end', 'guild_master'] }, result: '그날부터 {name:은} 도시를 지키는 괴물이 되었다. 아무도 고마워하지 않는, 고마워해서도 안 되는 일. {contractor:은} 밤마다 봉인 쪽을 보며 몸을 떨었다.' },
      { text: '진실을 세상에 알린다', hint: HINT, effects: { traits: { compassion: 5, suspicion: 4 }, rank: -2, flags: ['pred_end', 'guild_exposed'] }, result: '도시는 혼란에 빠졌다. 길드를 불태우자는 사람들과, 봉인을 위해 길드가 필요하다는 사람들. 답은 누구도 몰랐다. 다만 이제 모두가 알고는 있었다.' },
      { text: '봉인 앞에 내 그림자를 내민다', effects: { traits: { devotion: 6, compassion: 4 }, affinity: -10, toll: 20, flags: ['pred_end', 'sealed_by_self'] }, result: '봉인이 {name}의 그림자 한 귀퉁이를 삼켰다. 붉은 빛이 잠시 잦아들었다. 길드장이 처음으로 고개를 숙였다. "그런 방법도 있었군. 아무도 해 보지 않았을 뿐."' },
    ],
  },

  // ══ 신전파: 신의 잔재를 모시는 자들 ══
  {
    id: 'ft_temple_call',
    stage: ['youth', 'youngAdult'],
    when: { notFlags: ['faction_temple', 'faction_severance', 'faction_predators', 'faction_inspectors'], any: [{ tierMin: { devotion: 2 } }, { kind: ['godRemnant'] }] },
    weight: 7,
    text: '신전의 젊은 사제가 {name:을} 찾아왔다. "당신의 기도 소리가 신전까지 들렸습니다. 신의 잔재와 계약하지 않았어도, 신을 섬길 수는 있습니다. 신전파는 모든 그림자에게 문을 엽니다."',
    choices: [
      { text: '신전파에 들어간다', hint: HINT, effects: { traits: { devotion: 5, suspicion: -3 }, flags: ['faction_temple'] }, result: '흰 옷을 받던 날, {contractor:은} 신전의 촛불 앞에서 이상하게 조용했다.' },
      { text: '정중히 거절한다', effects: { traits: { suspicion: 3 } }, result: '사제는 웃으며 물러났다. "문은 늘 열려 있습니다." 그 말이 오래 남았다.' },
    ],
  },
  {
    id: 'ft_1',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['faction_temple'], notFlags: ['temple_1'] },
    weight: 26,
    text: '서약식 날, 대신관이 신전파의 내력을 들려주었다.\n\n"천 년 전 첫 계약 때, 신은 멸망을 막기 위해 스스로를 수천 조각으로 쪼갰다. 그 조각들이 오늘날 신의 잔재다. 우리는 그 조각들이 언젠가 다시 하나가 되는 날을 기다린다. 그날 신은 돌아오고, 계약은 필요 없어진다."',
    choices: [
      { text: '서약한다', hint: HINT, effects: { traits: { devotion: 6, compassion: 2 }, flags: ['temple_1'] }, result: '서약의 말이 끝나자 신전의 종이 저절로 울렸다. 대신관이 놀란 눈으로 {name:을} 보았다.' },
      { text: '"신이 돌아오면 우리 계약체들은 어떻게 됩니까?"', effects: { traits: { suspicion: 5 }, flags: ['temple_1'] }, result: '대신관은 대답하지 않았다. 대신 {name}의 이름을 장부 맨 뒷줄에 조용히 적어 넣었다. 감시 대상 명단이었다.' },
      { text: '신전을 떠난다', effects: { traits: { impulse: 3 }, unflags: ['faction_temple'] }, result: '흰 옷을 벗어 두고 나왔다. 촛불 하나가 {name}의 등 뒤에서 꺼졌다.' },
    ],
  },
  {
    id: 'ft_2',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['faction_temple', 'temple_1'], notFlags: ['temple_2'] },
    weight: 60,
    text: '신전 지하에 성유물이 있었다. 신의 손가락뼈 한 마디. 천 년 동안 하나도 쪼개지지 않은, 신의 마지막 온전한 조각이었다. 그 성유물을 지키는 일이 {name}에게 맡겨졌다.\n\n어느 밤, 회랑의 귀족이 찾아왔다. "그 뼈를 내게 팔면, 당신 가문을 대가문으로 올려 주겠소."',
    choices: [
      { text: '성유물을 지킨다', hint: HINT, effects: { traits: { devotion: 6 }, flags: ['temple_2'] }, result: '귀족은 빈손으로 돌아갔다. 그날 밤 성유물이 아주 희미하게 따뜻해졌다. 마치 고맙다는 듯이.' },
      { text: '성유물을 판다', effects: { traits: { ambition: 6, cold: 4 }, rank: 2, toll: 8, flags: ['temple_2', 'relic_sold'] }, result: '가문의 이름이 회랑의 장부로 옮겨졌다. 신전에서는 아무도 그 일을 입에 올리지 않았다. 대신 {name}의 촛불만 매일 아침 꺼져 있었다.' },
      { text: '성유물에 대고 기도한다', effects: { traits: { devotion: 4, compassion: 3 }, affinity: 6, flags: ['temple_2', 'relic_spoke'] }, result: '손가락뼈가 아주 작은 목소리로 대답했다. "돌아가고 싶지 않다. 쪼개진 채로, 너희 곁에 있는 게 좋다." {name:은} 그 말을 누구에게도 하지 않았다.' },
    ],
  },
  {
    id: 'ft_3',
    stage: ['midlife', 'elder'],
    when: { flags: ['faction_temple', 'temple_2'], notFlags: ['temple_end'] },
    weight: 70,
    spectacle: { art: 'crown', tone: 'glory', title: '신전의 분열', sub: '신을 기다리는 자들이 둘로 갈라졌다' },
    text: '신전이 회랑과 손을 잡았다. 대신관은 신이 돌아오는 날, 그 신의 이름으로 왕을 세우겠다고 약속했다. 젊은 사제들이 반발했다. "신은 왕을 위해 돌아오는 게 아니다."\n\n양쪽 모두 {name:을} 바라보았다. 성유물을 지켜 온 자의 말이라면 신전이 따를 것이었다.',
    choices: [
      { text: '젊은 사제들을 이끈다', hint: HINT, effects: { traits: { compassion: 5, impulse: 3 }, rank: -1, flags: ['temple_end', 'temple_reform'] }, result: '신전은 둘로 갈라졌다. 우물 근처에 작은 신전이 새로 섰다. 문이 늘 열려 있는 신전. 그곳의 촛불은 회랑의 신전보다 밝았다.' },
      { text: '대신관의 자리에 오른다', effects: { traits: { ambition: 6, devotion: 3 }, rank: 2, flags: ['temple_end', 'high_priest'] }, result: '흰 옷 위에 금실 망토가 걸쳐졌다. 회랑과 신전의 장부가 처음으로 {name}의 손에서 하나가 되었다.' },
      { text: '신전을 떠나 홀로 기도한다', effects: { traits: { devotion: 5, suspicion: 3 }, unflags: ['faction_temple'], flags: ['temple_end'] }, result: '신전 밖에도 신은 있었다. 적어도 {name}에게는. 골목의 작은 돌 제단 앞에서, {name:은} 남은 생 동안 매일 아침 기도했다.' },
    ],
  },

  // ══ 계약소 감찰관: 질서를 지키는 펜 ══
  {
    id: 'fi_1',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['faction_inspectors'], notFlags: ['insp_1'] },
    weight: 26,
    text: '감찰관이 된 뒤 첫 사건이었다. 재의 골목의 한 여자가 아이의 계약체를 등록하지 않고 숨겼다. 아이의 계약체는 규격 외로 보였다. 등록되면 아이는 계약소로 끌려간다.\n\n여자가 {name}의 발밑에 엎드렸다. "제발, 우리 아이를 데려가지 마세요."',
    choices: [
      { text: '규정대로 등록한다', effects: { traits: { cold: 6, ambition: 3, compassion: -3 }, rank: 1, flags: ['insp_1'] }, result: '아이는 그날 계약소의 마차에 실려 갔다. 여자의 울음소리가 골목 끝까지 따라왔다. {name}의 휘장에 처음으로 별 하나가 달렸다.' },
      { text: '못 본 척한다', hint: HINT, effects: { traits: { compassion: 5, suspicion: 3 }, flags: ['insp_1', 'insp_mercy'] }, result: '보고서에는 "이상 없음"이라고 적었다. 그날 밤 여자가 아이를 데리고 우물 쪽으로 사라졌다. 감찰관의 장부에 처음으로 거짓말이 적혔다.' },
      { text: '휘장을 반납한다', effects: { traits: { impulse: 4, compassion: 4 }, unflags: ['faction_inspectors'], rank: -1 }, result: '은빛 휘장을 책상 위에 두고 나왔다. 상관은 한숨만 쉬었다. "자네 같은 사람이 한 해에 셋은 나가지."' },
    ],
  },
  {
    id: 'fi_2',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['faction_inspectors', 'insp_1', 'met_friend'], notFlags: ['insp_2', 'friend_gone', 'friend_taken', 'lost_friend'] },
    weight: 60,
    text: '해방회 소탕 명령이 내려왔다. 명단 맨 위에 익숙한 이름이 있었다. {friend}. 어린 시절 함께 골목을 뛰어다니던 그 이름이었다.\n\n"자네가 그를 안다지. 직접 데려오게." 상관이 말했다.',
    choices: [
      { text: '{friend:을} 체포한다', effects: { traits: { cold: 7, ambition: 4, devotion: -4 }, rank: 2, flags: ['insp_2'], lose: '어린 시절 친구와의 우정' }, result: '{friend:은} 저항하지 않았다. 수갑을 차며 한 마디만 했다. "너는 끝까지 장부 편이구나." {name:은} 대답하지 못했다.' },
      { text: '{friend}에게 미리 알려 준다', hint: HINT, effects: { traits: { devotion: 6, compassion: 3 }, toll: 6, flags: ['insp_2', 'insp_traitor'] }, result: '{friend:은} 그날 밤 성벽 쪽으로 사라졌다. 소탕은 실패했다. 상관은 {name:을} 오래 쳐다보았다. 의심의 눈빛이었다.' },
      { text: '명단에서 그 이름을 지운다', effects: { traits: { suspicion: 5, cold: 3 }, flags: ['insp_2'] }, result: '펜 한 번에 이름 하나가 사라졌다. 감찰관의 펜은 그렇게 무거웠다. {friend:은} 끝내 그 사실을 몰랐다.' },
    ],
  },
  {
    // 친구를 잃었거나 만난 적 없는 생: 명단 맨 위에는 옛 스승이 있다
    id: 'fi_2b',
    stage: ['youngAdult', 'midlife'],
    when: { flags: ['faction_inspectors', 'insp_1'], notFlags: ['insp_2'], any: [{ notFlags: ['met_friend'] }, { flags: ['friend_gone'] }, { flags: ['friend_taken'] }, { flags: ['lost_friend'] }] },
    weight: 60,
    text: '해방회 소탕 명령이 내려왔다. 명단 맨 위에 익숙한 이름이 있었다. {name}에게 글을 가르쳐 준 골목의 늙은 필경사였다. 그가 해방회의 전단을 베껴 쓰고 있었다.\n\n"자네가 그를 안다지. 직접 데려오게." 상관이 말했다.',
    choices: [
      { text: '스승을 체포한다', effects: { traits: { cold: 7, ambition: 4, devotion: -4 }, rank: 2, flags: ['insp_2'], lose: '옛 스승의 마지막 수업' }, result: '노인은 저항하지 않았다. 수갑을 차며 웃었다. "글을 가르쳐 줬더니, 그 글로 나를 잡는구나. 잘 배웠다." {name:은} 대답하지 못했다.' },
      { text: '스승에게 미리 알려 준다', hint: HINT, effects: { traits: { devotion: 6, compassion: 3 }, toll: 6, flags: ['insp_2', 'insp_traitor'] }, result: '노인은 그날 밤 우물 쪽으로 사라졌다. 소탕은 실패했다. 상관은 {name:을} 오래 쳐다보았다. 의심의 눈빛이었다.' },
      { text: '명단에서 그 이름을 지운다', effects: { traits: { suspicion: 5, cold: 3 }, flags: ['insp_2'] }, result: '펜 한 번에 이름 하나가 사라졌다. 노인은 끝내 그 사실을 몰랐다. 감찰관의 펜은 그렇게 무거웠다.' },
    ],
  },
  {
    id: 'fi_3',
    stage: ['midlife', 'elder'],
    when: { flags: ['faction_inspectors', 'insp_2'], notFlags: ['insp_end'] },
    weight: 70,
    spectacle: { art: 'seal', tone: 'mystery', title: '원장(原帳)', sub: '계약소 가장 깊은 금고의 장부' },
    text: '감찰관장이 된 날, 계약소 가장 깊은 금고의 열쇠를 받았다. 그 안에는 장부 한 권뿐이었다. 하이델의 모든 계약이 적힌 원장. 첫 장에 첫 계약의 숨은 조항이 있었다.\n\n"이 장부가 다 차는 날, 첫 계약은 만료된다. 그날 하이델은 계약체들의 것이 된다."\n\n남은 장은 세 장뿐이었다.',
    choices: [
      { text: '원장에 새 장을 덧붙인다', effects: { traits: { cold: 5, ambition: 5 }, rank: 2, toll: 10, flags: ['insp_end', 'ledger_extended'] }, result: '피로 쓴 종이를 꿰매 붙였다. 장부는 백 장 두꺼워졌다. 하이델의 끝은 백 년 미뤄졌다. 그 사실을 아는 사람은 {name} 하나뿐이었다.' },
      { text: '원장을 봉인하고 비밀을 지킨다', hint: HINT, effects: { traits: { suspicion: 6, devotion: 3 }, flags: ['insp_end'] }, result: '금고 문을 닫았다. 계약소는 오늘도 새 계약을 적었다. 한 줄 적힐 때마다 {name:은} 남은 장을 셌다.' },
      { text: '원장을 불태운다', effects: { traits: { impulse: 7, compassion: 3 }, affinity: -10, toll: 15, flags: ['insp_end', 'contract_torn'] }, result: '원장은 쉽게 타지 않았다. 사흘 밤낮이 걸렸다. 다 탄 날 아침, 하이델의 모든 그림자가 한 번 떨렸다. 무슨 일이 일어났는지는 아직 아무도 모른다.' },
    ],
  },
];
