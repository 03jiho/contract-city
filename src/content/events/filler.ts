// 이벤트 사이를 채우는 한 줄. stage를 생략하면 모든 단계에서 쓰인다.
import type { FillerDef } from '../../engine/types';

export const FILLERS: FillerDef[] = [
  { text: '계약소의 종이 열두 번 울렸다. 누군가의 계약이 또 정산되었다.' },
  { text: '{contractor:은} 오늘 아무 말도 하지 않았다.' },
  { text: '그림자가 한 박자 늦게 따라왔다.' },
  { stage: 'childhood', text: '이웃집 아이의 계약체가 밤새 울었다.' },
  { stage: 'childhood', text: '{name:은} 그림자와 숨바꼭질을 했다. 그림자가 이겼다.' },
  { stage: 'childhood', when: { flags: ['covered_mirrors'] }, text: '덮인 거울 앞에서 어머니가 또 기도를 했다.' },
  { stage: 'youth', text: '감정식에서 최하등급을 받은 아이가 우물 쪽으로 걸어가는 것을 보았다.' },
  { stage: 'youth', text: '처음으로 술을 마셨다. {contractor:은} 그 맛을 궁금해했다.' },
  { stage: ['youngAdult', 'midlife'], text: '금빛 회랑의 첨탑에 불이 켜졌다. 아래에서 올려다보면 별처럼 보였다.' },
  { stage: ['youngAdult', 'midlife'], text: '해약파 한 명이 광장에서 목이 매달렸다. 사람들은 그림자만 쳐다보았다.' },
  { stage: 'midlife', text: '오랜만에 웃었다. 웃는 법이 조금 낯설었다.' },
  { stage: 'elder', text: '손등의 주름 사이로 오래된 계약 문양이 희미하게 비쳤다.' },
  { stage: 'elder', text: '꿈속에서 처음 보는 아이가 {name}의 이름을 불렀다.' },
  { when: { district: ['well'] }, text: '우물 바닥에서 올라오는 바람은 언제나 따뜻했다. 그래서 더 무서웠다.' },
  { when: { district: ['gilded'] }, text: '회랑의 연회에서는 아무도 자기 계약체 이야기를 하지 않았다.' },
  // 계약체 종류별
  { when: { kind: ['demon'] }, text: '{contractor:은} 남의 거래를 엿듣는 것을 좋아했다. 오늘도 그랬다.' },
  { when: { kind: ['wraith'] }, text: '잠결에 누군가 머리를 쓰다듬었다. 손은 차가웠다.' },
  { when: { kind: ['spirit'] }, text: '바람이 {name}의 걸음보다 먼저 모퉁이를 돌았다.' },
  { when: { kind: ['godRemnant'] }, text: '촛불이 저절로 켜졌다. {contractor:은} 기도를 기다리고 있었다.' },
  { when: { kind: ['hungry'] }, text: '찬장의 음식이 또 사라졌다. 이빨 자국은 없었다.' },
  // 상태별
  { when: { flags: ['name_erased'] }, text: '누군가 {name:을} 부르려다, 입을 다물었다.' },
  { when: { flags: ['abandoned'] }, text: '그림자가 더는 따라오지 않았다. 홀가분하고, 조금 쓸쓸했다.' },
  { stage: ['midlife', 'elder'], when: { flags: ['has_heir'] }, text: '아이의 그림자도 둘이었다. 당연한 일이었다.' },
  { when: { flags: ['partner'] }, text: '곁의 사람이 잠결에 {name}의 손을 찾았다.' },
  { when: { tollMin: 60 }, text: '거울 속 얼굴에서 무언가 빠져나간 자국이 보였다.' },
  { stage: ['youngAdult', 'midlife', 'elder'], text: '계약소 앞에 새 명단이 붙었다. 아는 이름이 둘 있었다.' },
];
