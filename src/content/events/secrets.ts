// 계약체마다 한 생에 한 번 열리는 특수 사건 (secret_*).
//   개인의 일 (중간 난이도): 아귀·망령·도플갱어·아누비스. 장년 이후, 관계가 깊을 때.
//   도시의 일 (높은 난이도): 악마·정령·신의 잔재·베히모스·세이렌. 먼저 전조(om_*)가 와야 하고,
//     친밀 80 이상, 그 계약체가 좋아하는 성향이 가장 깊어야 열린다.
// 아홉 비밀을 모두 보면 업적 '아홉 개의 비밀'.
import type { EventDef } from '../../engine/types';

// 개인의 비밀: 한몸 이상으로 깊어진 관계에서만
const HINT = '이 선택은 마음에 흔적을 남긴다';
const DEEP = [{ bond: ['accomplice', 'master', 'mastered'] as ('accomplice' | 'master' | 'mastered')[] }];

export const SECRET_IDS = ['sp_demon_deal', 'sp_wraith_name', 'sp_spirit_wind', 'sp_god_altar', 'sp_hungry_full', 'sp_mirror_true', 'sp_ledger_misprint', 'sp_beast_awaken', 'sp_singer_song'];

export const secrets: EventDef[] = [
  // ══ 전조: 도시 규모의 비밀은 먼저 조짐이 온다 ══
  {
    id: 'om_demon',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['demon'], tierMin: { ambition: 3 }, affinityMin: 60 },
    weight: 20,
    text: '{contractor:의} 장부 맨 뒷장에 처음 보는 글씨가 생겼다. 누렇게 바랜 종이, 지금은 아무도 쓰지 않는 옛 글자. 서명란에는 이름 대신 손톱자국 하나가 찍혀 있었다.\n\n{contractor:은} 그 장을 보고 아주 오래 아무 말도 하지 않았다.',
    choices: [
      { text: '그 장이 무엇인지 묻는다', effects: { traits: { suspicion: 3 }, affinity: 4, flags: ['demon_omen'] }, result: '"내가 처음 맺은 계약이다. 천 년 동안 닫혀 있던 장이, 왜 지금 네 장부에 나타났는지는 나도 모르겠군." 그것은 웃지 않았다.' },
      { text: '모른 척 장부를 덮는다', effects: { traits: { cold: 3 }, flags: ['demon_omen'] }, result: '덮어도 소용없었다. 다음 날 아침, 그 장은 장부 맨 앞에 와 있었다.' },
    ],
  },
  {
    id: 'om_spirit',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['spirit'], tierMin: { impulse: 2 }, affinityMin: 55 },
    weight: 20,
    text: '하이델의 바람은 늘 성벽 안에서만 돌았다. 그런데 그날 밤, 성벽 너머에서 처음 맡아 보는 바람이 불어왔다. 소금 냄새, 풀 냄새, 그리고 그림자가 없는 땅의 냄새.\n\n{contractor:이} 창가에 매달려 오래도록 그 냄새를 맡았다.',
    choices: [
      { text: '"저 바람은 어디서 왔어?"', effects: { traits: { impulse: 3 }, affinity: 4, flags: ['spirit_omen'] }, result: '"바람의 끝에서." 정령이 속삭였다. "언젠가 너를 거기 데려가고 싶어. 아직은 길이 안 열렸지만."' },
      { text: '창문을 닫는다', effects: { traits: { devotion: 3 }, flags: ['spirit_omen'] }, result: '창문을 닫아도, 그 냄새는 방 안에 오래 남았다.' },
    ],
  },
  {
    id: 'om_god',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['godRemnant'], tierMin: { devotion: 2 }, affinityMin: 55 },
    weight: 20,
    text: '{name:이} 지나가면 꺼진 촛불이 저절로 켜지기 시작했다. 처음엔 집 안에서만, 다음엔 골목에서, 그다음엔 신전 전체에서. 사람들이 {name}의 집 앞에 조용히 무릎을 꿇기 시작했다.\n\n"모인다." {contractor:이} 말했다. "천 년 동안 흩어져 있던 것이."',
    choices: [
      { text: '무릎 꿇은 사람들을 일으켜 세운다', hint: HINT, effects: { traits: { compassion: 4 }, flags: ['god_omen'] }, result: '사람들은 일어나지 않았다. 대신 {name}의 손을 잡고 울었다. {contractor:은} 그 눈물을 하나도 남기지 않고 받아 마셨다.' },
      { text: '기도를 받아들인다', effects: { traits: { devotion: 4, ambition: 3 }, affinity: 5, flags: ['god_omen'] }, result: '기도가 쌓일수록 그림자가 밝아졌다. 그림자가 밝아진다는 것이 무엇을 뜻하는지, 아무도 몰랐다.' },
    ],
  },
  {
    id: 'om_beast',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['beast'], tierMin: { impulse: 2 }, affinityMin: 55 },
    weight: 20,
    text: '새벽마다 땅이 울렸다. 계약소는 지진이라고 했다. 하지만 {name:은} 알았다. 그것은 제 가슴속에서 울리는 심장 소리와 정확히 같은 박자였다.\n\n잠든 짐승이 천 년 만에 몸을 뒤척이고 있었다.',
    choices: [
      { text: '그 박자에 맞춰 숨을 쉰다', effects: { traits: { impulse: 3 }, affinity: 5, flags: ['beast_omen'] }, result: '숨을 맞추자 땅의 울림이 잦아들었다. 짐승이 그르렁거렸다. "…곧. 곧 깬다."' },
      { text: '짐승에게 더 자라고 속삭인다', effects: { traits: { devotion: 3 }, dominance: 5, flags: ['beast_omen'] }, result: '울림이 잠시 멎었다. 그러나 이튿날 새벽, 더 크게 돌아왔다.' },
    ],
  },
  {
    id: 'om_singer',
    stage: ['youngAdult', 'midlife'],
    when: { kind: ['singer'], tierMin: { compassion: 2 }, affinityMin: 55 },
    weight: 20,
    text: '골목의 아이들이 잠결에 같은 노래를 흥얼거렸다. 아무도 가르쳐 준 적 없는 노래였다. 다음 날엔 어른들이, 그다음 날엔 계약소의 서기들이 같은 노래를 흥얼거렸다.\n\n{name:은} 그 노래를 알았다. {contractor:이} 밤마다 {name}에게 불러 주던 노래였다.',
    choices: [
      { text: '{contractor:에게} 왜 그러냐고 묻는다', effects: { traits: { suspicion: 3 }, affinity: 3, flags: ['singer_omen'] }, result: '"연습이야." 세이렌이 웃었다. "언젠가 이 도시 전체를 위해 부를 노래의."' },
      { text: '함께 흥얼거린다', effects: { traits: { compassion: 3 }, affinity: 5, flags: ['singer_omen'] }, result: '그날 밤, 도시 전체가 같은 꿈을 꾸었다. 깨어나서 기억하는 사람은 없었다.' },
    ],
  },

  // ══ 도시 규모의 비밀 (전조 + 친밀 80 + 성향이 가장 깊을 때) ══
  {
    id: 'sp_demon_deal',
    stage: ['midlife', 'elder'],
    when: { kind: ['demon'], flags: ['demon_omen'], affinityMin: 85, tierMin: { ambition: 3 } },
    weight: 40,
    spectacle: { art: 'demon', tone: 'dread', title: '최초의 거래', sub: '천 년 전 맺은 첫 계약서가 펼쳐졌다' },
    text: '악마가 그 장을 펼쳤다. 천 년 전, 멸망을 피하려던 이들이 처음 서명한 계약서. 그 계약을 받아 준 것이 바로 이 악마였다.\n\n"계약 당사자는 모두 죽었다. 계약은 아직 살아 있다. 누군가 이어받지 않으면, 이 도시와 맺은 첫 계약은 다음 정산일에 효력을 잃는다." 악마가 {name:을} 보았다. "그러면 하이델의 모든 계약이 함께 끊어진다."',
    choices: [
      { text: '첫 계약을 이어받는다', effects: { traits: { ambition: 6, cold: 4 }, affinity: 10, rank: 3, toll: 15, flags: ['secret_demon', 'first_heir'] }, result: '서명란의 손톱자국 옆에 {name}의 이름이 피로 새겨졌다. 그날부터 도시의 모든 계약이 {name}의 이름을 거쳐 지나갔다. 사람들은 이유도 모른 채 {name}에게 고개를 숙였다.' },
      { text: '계약서를 찢는다', hint: HINT, effects: { traits: { impulse: 6, compassion: 3 }, affinity: -20, dominance: 20, flags: ['secret_demon', 'contract_torn'] }, result: '종이는 찢어지지 않았다. 대신 도시 곳곳에서 그림자 몇 개가 끊어져 나갔다. 악마는 처음으로 진심으로 웃었다. "천 년 만에 나를 놀라게 한 자로군."' },
      { text: '계약서를 계약소에 판다', effects: { traits: { cold: 6, ambition: 4 }, rankAtLeast: 10, affinity: -10, flags: ['secret_demon'] }, result: '계약소는 그 종이 한 장에 회랑의 저택 한 채 값을 치렀다. 악마는 말했다. "역시 너는 나를 닮았어. 그게 칭찬인지는 모르겠지만."' },
    ],
  },
  {
    id: 'sp_spirit_wind',
    stage: ['midlife', 'elder'],
    when: { kind: ['spirit'], flags: ['spirit_omen'], affinityMin: 80, tierMin: { impulse: 3 } },
    weight: 40,
    spectacle: { art: 'spirit', tone: 'mystery', title: '바람의 끝', sub: '성벽 너머로 길이 열렸다' },
    text: '정령이 {name:을} 들어 올렸다. 지붕을 넘고, 회랑의 첨탑을 넘고, 아무도 넘지 못한다는 성벽을 넘었다. 성벽 너머에는 그림자가 하나뿐인 사람들의 땅, 아르벤의 불빛이 보였다.\n\n"여기가 바람의 끝이야." 정령이 속삭였다. "더 가면 나는 따라갈 수 없어. 하지만 너는 갈 수 있어."',
    choices: [
      { text: '아르벤의 불빛을 눈에 새긴다', effects: { traits: { impulse: 4, suspicion: -3 }, affinity: 8, flags: ['secret_spirit', 'arven_contact'] }, result: '돌아온 뒤에도 그 불빛은 눈꺼풀 안쪽에 남아 있었다. 언제든 갈 수 있다는 것을 알게 되자, 하이델이 처음으로 조금 덜 무서워졌다.' },
      { text: '"너 없이는 안 가."', hint: HINT, effects: { traits: { devotion: 6 }, affinity: 15, flags: ['secret_spirit'] }, result: '정령은 한참 동안 바람을 멈췄다. 하이델에서 바람이 멎은 유일한 밤이었다. 그리고 다시 불었다. 아주 따뜻하게.' },
      { text: '정령을 놓아준다', effects: { traits: { compassion: 6, devotion: -3 }, affinity: -15, dominance: 10, toll: 10, flags: ['secret_spirit', 'spirit_freed'] }, result: '"가. 너는 원래 바람이잖아." 정령은 성벽 너머로 한 번 날았다가 돌아왔다. 돌아올 필요가 없었는데도. 그 뒤로 정령의 바람에는 소금 냄새가 섞였다.' },
    ],
  },
  {
    id: 'sp_god_altar',
    stage: ['midlife', 'elder'],
    when: { kind: ['godRemnant'], flags: ['god_omen'], affinityMin: 80, tierMin: { devotion: 3 } },
    weight: 40,
    spectacle: { art: 'godRemnant', tone: 'glory', title: '부활의 제단', sub: '흩어졌던 신이 다시 모이려 한다' },
    text: '신전 지하, 천 년 동안 닫혀 있던 제단에 불이 들어왔다. {contractor:이} 말했다. "첫 계약 때 나는 스스로를 수천 조각으로 쪼개 이 도시의 아이들에게 나누어 주었다. 이제 충분한 기도가 모였다. 한 조각만 더 있으면, 나는 다시 신이 된다."\n\n그 마지막 조각이 무엇인지, {name:은} 묻지 않아도 알았다.',
    choices: [
      { text: '스스로 마지막 조각이 된다', hint: HINT, effects: { traits: { devotion: 8, compassion: 4 }, affinity: 20, toll: 30, flags: ['secret_god', 'god_reborn'] }, result: '제단 위에서 {name}의 그림자가 빛으로 녹아내렸다. 그날 밤 하이델의 모든 신전에 동시에 불이 켜졌다. {name:은} 살아남았다. 다만 그 뒤로, 자기 그림자가 무엇을 기도하는지 늘 들을 수 있었다.' },
      { text: '"신은 한 번 죽었으면 됐다."', effects: { traits: { suspicion: 6, cold: 3 }, affinity: -20, dominance: 15, flags: ['secret_god'] }, result: '제단의 불이 꺼졌다. {contractor:은} 오래 침묵했다. "…너는 옳을지도 모른다. 신이 다시 서면, 그 아래 무릎 꿇을 자들이 또 생기겠지."' },
      { text: '신전에 그 자리를 넘긴다', effects: { traits: { ambition: 5, devotion: 2 }, rank: 2, flags: ['secret_god', 'faction_temple'] }, result: '대신관이 직접 내려와 {name}의 손에 입을 맞췄다. 신이 되돌아올 날은 미뤄졌다. 대신 신전이 {name:을} 그 날의 수호자로 삼았다.' },
    ],
  },
  {
    id: 'sp_beast_awaken',
    stage: ['midlife', 'elder'],
    when: { kind: ['beast'], flags: ['beast_omen'], affinityMin: 80, tierMin: { impulse: 3 } },
    weight: 40,
    spectacle: { art: 'beast', tone: 'dread', title: '완전한 각성', sub: '천 년의 잠이 끝나려 한다' },
    text: '그날 밤 땅이 갈라졌다. {name}의 그림자가 골목 전체를 덮을 만큼 부풀어 올랐다. 짐승이 눈을 떴다. 반쯤이 아니라, 완전히.\n\n"…배고프지 않다. 화나지도 않다. 그냥… 일어나고 싶다." 짐승이 말했다. 일어서면 하이델의 계단 절반이 무너진다는 것을, 짐승도 {name}도 알고 있었다.',
    choices: [
      { text: '일어서게 둔다', effects: { traits: { impulse: 6, cold: 3 }, affinity: 15, toll: 15, rank: -2, flags: ['secret_beast', 'city_scarred'] }, result: '짐승이 일어섰다. 재의 골목의 굴뚝 절반이 쓰러졌고, 계약소의 시계탑이 기울었다. 짐승은 단 한 번 하늘을 향해 울고 다시 엎드렸다. "…시원하다." 도시는 그날을 "짐승의 밤"이라 불렀다.' },
      { text: '내 몸을 내주고 다시 재운다', hint: HINT, effects: { traits: { devotion: 6, compassion: 4 }, affinity: 10, dominance: -20, toll: 20, flags: ['secret_beast'] }, result: '{name:은} 짐승을 끌어안았다. 짐승의 잠이 {name}의 몸으로 흘러들어 왔다. 그 뒤로 {name:은} 남들보다 오래 잤고, 꿈속에서 늘 거대한 무언가의 등에 기대어 있었다.' },
      { text: '성벽 밖으로 데리고 나간다', effects: { traits: { impulse: 4, suspicion: 3 }, affinity: 5, toll: 10, flags: ['secret_beast', 'arven_contact'] }, result: '짐승은 성벽 밖 황야에서 일어섰다. 아무것도 무너지지 않았다. 국경 너머 아르벤의 파수꾼들이 그 그림자를 보고 경보를 울렸다. 짐승은 그들을 향해 꼬리를 한 번 흔들었다.' },
    ],
  },
  {
    id: 'sp_singer_song',
    stage: ['midlife', 'elder'],
    when: { kind: ['singer'], flags: ['singer_omen'], affinityMin: 80, tierMin: { compassion: 3 } },
    weight: 40,
    spectacle: { art: 'singer', tone: 'mystery', title: '마지막 노래', sub: '도시 전체가 숨을 죽였다' },
    text: '세이렌이 계약소 시계탑 꼭대기에 올라섰다. "이 노래를 부르면, 하이델의 모든 사람이 한 시간 동안 계약을 잊어. 자기가 누구와 무엇을 걸었는지. 그 한 시간 동안 사람들은 그냥 사람이야."\n\n세이렌이 {name:을} 내려다보았다. "대신 나는 다시는 노래할 수 없어. 함께 불러 줄래?"',
    choices: [
      { text: '함께 부른다', hint: HINT, effects: { traits: { compassion: 6, devotion: 4 }, affinity: 15, flags: ['secret_singer', 'singer_silent'] }, result: '한 시간 동안 하이델에는 그림자가 하나씩뿐이었다. 사람들은 이유도 모른 채 서로를 끌어안았다. 노래가 끝났을 때, 세이렌은 웃고 있었다. 소리 없이.' },
      { text: '노래를 막는다', effects: { traits: { cold: 5, suspicion: 3 }, affinity: -15, dominance: 15, flags: ['secret_singer'] }, result: '"…너는 내 목소리를 지켜 준 거야, 아니면 이 도시를 지킨 거야?" 세이렌은 대답을 기다리지 않았다. 그날 밤 아주 작은 소리로, {name}만을 위해 노래했다.' },
      { text: '노래를 바꿔 부른다: 해방의 노래로', effects: { traits: { impulse: 5, compassion: 3 }, affinity: 8, flags: ['secret_singer', 'faction_severance'] }, result: '사람들은 잊는 대신 기억했다. 자기가 무엇을 내주고 살아 왔는지. 그날 밤 해방회의 지하실 문이 처음으로 열린 채 닫히지 않았다.' },
    ],
  },

  // ══ 개인의 비밀 (장년 이후, 관계가 깊을 때) ══
  {
    id: 'sp_hungry_full',
    stage: ['midlife', 'elder'],
    when: { kind: ['hungry'], tollMin: 40, any: DEEP },
    weight: 30,
    text: '{contractor:이} 처음으로 말했다. "…배불러."\n\n천 년 동안 한 번도 해 본 적 없는 말이었다. {name:은} 이상하게 오싹했다. 무엇을 먹고 배가 불렀는지, 아귀의 이빨 사이에 낀 실 한 가닥을 보고서야 알았다. 그것은 {name}의 어린 시절이었다.',
    choices: [
      { text: '무엇을 더 먹었는지 묻는다', effects: { traits: { suspicion: 5 }, affinity: 5, flags: ['secret_hungry'] }, result: '아귀는 하나씩 말해 주었다. 첫눈 냄새, 어머니의 자장가, 처음 웃었던 날. "다 맛있었어. 너는 맛있는 사람이야." 칭찬이었다.' },
      { text: '아귀의 배를 쓰다듬어 준다', hint: HINT, effects: { traits: { compassion: 6, devotion: 3 }, affinity: 12, flags: ['secret_hungry'] }, result: '아귀가 처음으로 잠들었다. 이빨을 갈지 않고. 그 잠은 사흘 동안 이어졌고, 그 사흘 동안 {name:은} 아무것도 잃지 않았다.' },
      { text: '먹은 것을 돌려 달라고 명령한다', effects: { traits: { impulse: 4, cold: 3 }, affinity: -15, dominance: 12, toll: -15, flags: ['secret_hungry'] }, result: '아귀는 울면서 토해 냈다. 돌아온 기억들은 반쯤 녹아 있었다. 그래도 {name}의 것이었다.' },
    ],
  },
  {
    id: 'sp_wraith_name',
    stage: ['midlife', 'elder'],
    when: { kind: ['wraith'], tierMin: { devotion: 3 }, any: DEEP },
    weight: 30,
    text: '망령이 갑자기 울기 시작했다. "기억났어. 내 이름. 나는… 나는 백 년 전 이 집에 살던 사람이었어."\n\n망령은 자기를 죽인 사람의 이름도 기억해 냈다. 그 이름은 지금 회랑의 어느 가문 족보 맨 위에 적혀 있었다.',
    choices: [
      { text: '원한을 풀어 주러 간다', effects: { traits: { impulse: 5, compassion: 3 }, affinity: 10, toll: 8, flags: ['secret_wraith'] }, result: '족보 맨 위의 이름 옆에 붉은 줄이 그어졌다. 그 가문은 그해 겨울 회랑에서 내려갔다. 망령은 가벼워졌다. 그래도 {name}의 곁을 떠나지 않았다. "원한 말고도 남을 이유가 생겼거든."' },
      { text: '망령의 이름을 불러 준다', hint: HINT, effects: { traits: { devotion: 5, compassion: 4 }, affinity: 15, flags: ['secret_wraith'] }, result: '백 년 만에 누군가 그 이름을 불렀다. 망령은 원한 같은 건 잊어버렸다. 그 대신 매일 밤 {name:에게} 자기 이름을 불러 달라고 졸랐다.' },
      { text: '다시 잊게 둔다', effects: { traits: { cold: 5 }, affinity: -8, flags: ['secret_wraith'] }, result: '"잊는 게 나아." {name:이} 말했다. 망령은 대답하지 않았다. 다음 날 아침, 망령은 정말로 잊어버렸다. 자기 이름도, {name:이} 그 말을 했다는 것도.' },
    ],
  },
  {
    id: 'sp_mirror_true',
    stage: ['midlife', 'elder'],
    when: { kind: ['mirror'], tierMin: { suspicion: 2 }, any: DEEP },
    weight: 30,
    text: '아침에 거울을 보았다. 거울 속의 {name:이} 먼저 웃었다. 그리고 거울 밖으로 걸어 나왔다.\n\n"오래 빌려 썼으니 이제 바꿀 차례야." 도플갱어가 {name}의 목소리로 말했다. "너도 거울 안이 궁금하지 않았어? 거기선 아무도 너한테 아무것도 요구하지 않아."',
    choices: [
      { text: '자리를 내준다', effects: { traits: { devotion: 4, ambition: -5 }, affinity: 15, flags: ['secret_mirror', 'name_erased'] }, result: '거울 안은 조용했다. 밖에서는 또 하나의 {name:이} 아주 잘 살았다. 아무도 차이를 몰랐다. {name} 자신만 빼고. 이름은 장부에서 지워졌다. 바깥의 그것이 새 이름을 썼으니까.' },
      { text: '거울을 깬다', hint: HINT, effects: { traits: { impulse: 5, suspicion: 4 }, affinity: -15, dominance: 15, toll: 10, flags: ['secret_mirror'] }, result: '유리 조각마다 다른 얼굴이 비쳤다. 그동안 도플갱어가 빌려 쓴 모든 얼굴이었다. 도플갱어는 조각들 사이에서 낄낄 웃었다. "괜찮아. 나는 어디에든 있으니까."' },
      { text: '하루씩 번갈아 살자고 한다', effects: { traits: { suspicion: 3, compassion: 3 }, affinity: 10, flags: ['secret_mirror', 'double_life'] }, result: '홀수 날엔 {name:이}, 짝수 날엔 그것이 살았다. 이상하게도 둘 다 행복했다. 다만 가끔, 어제의 기억이 누구 것인지 헷갈렸다.' },
    ],
  },
  {
    id: 'sp_ledger_misprint',
    stage: ['midlife', 'elder'],
    when: { kind: ['ledger'], ageMin: 40, any: DEEP },
    weight: 30,
    text: '아누비스가 장부를 넘기다 멈췄다. "…오기(誤記)다." 처음 듣는 당황한 목소리였다.\n\n장부에서 {name}의 이름과 우물에 사는 늙은 짐꾼의 이름이 뒤바뀌어 적혀 있었다. 이대로 두면 {name:이} 치를 대가는 짐꾼이, 짐꾼이 치를 대가는 {name:이} 치르게 된다. 날이 얼마 남지 않은 노인의 대가는 아주 가벼웠다.',
    choices: [
      { text: '장부를 바로잡는다', hint: HINT, effects: { traits: { devotion: 5, compassion: 3 }, affinity: 10, flags: ['secret_ledger'] }, result: '"정확하군." 아누비스가 처음으로 {name}에게 고개를 숙였다. 그 주에 늙은 짐꾼은 조용히 세상을 떴다. 장례식에 간 사람은 {name} 하나뿐이었다.' },
      { text: '그대로 둔다', effects: { traits: { cold: 6, ambition: 3 }, affinity: -5, toll: -12, flags: ['secret_ledger'] }, result: '{name}의 장부가 조금 가벼워졌다. 우물의 늙은 짐꾼은 이유도 모른 채 하루가 다르게 쇠약해졌다. 아누비스는 그 줄을 오래 쳐다보았다. "…기록은 기록이다."' },
      { text: '그 짐꾼을 찾아간다', effects: { traits: { compassion: 6 }, affinity: 5, toll: 5, flags: ['secret_ledger'] }, result: '짐꾼은 모든 이야기를 듣고 웃었다. "그럼 우리 둘 다 덤으로 사는 셈이군." 그날부터 두 사람은 매주 같은 술집에서 만났다. 장부에서 둘의 이름은 나란히 붙어 있었다.' },
    ],
  },
];
