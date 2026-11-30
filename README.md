# 계약의 도시

하이델에서 태어나는 모든 자는, 존재 하나와 계약한다.
무작위로 태어나 자동으로 흘러가는 한 번뿐인 인생에 몇 번 개입하고, 엔딩을 기록하는 다크 판타지 텍스트 게임.

정적 웹앱(서버 없음). Vite + TypeScript + 바닐라 DOM. 저장은 브라우저 localStorage.

## 실행

```bash
npm install
npm run dev        # 개발 서버
npm test           # 엔진 테스트
npm run check      # 콘텐츠 검증 (id 중복, 깨진 next, 치환 변수 오타, 아무도 안 세우는 플래그)
npm run sim        # 수천 판 자동 플레이 → 엔딩·칭호 분포, 고갈, 데드엔드 리포트
npm run build      # 타입 검사 + dist/ 빌드
npm run preview    # 빌드 결과 미리보기 (서비스 워커는 여기서만 동작)
npm run icons      # public/ 아이콘 다시 생성
```

## 폴더

| 위치 | 내용 |
|---|---|
| `src/content/` | **콘텐츠. 이벤트·칭호·엔딩·계약체·밸런스 — 보통은 여기만 고친다** |
| `src/engine/` | 게임 로직 (DOM 없음, 브라우저와 Node가 공유) |
| `src/ui/` | 화면, 저장, 엔딩 카드, 도감 |
| `scripts/` | `check-content`, `simulate`, `make-icons` |
| `PLAN.md` | 설계 문서 (스키마, 알고리즘, 마일스톤) |

## 이벤트 추가하기

`src/content/events/` 중 맞는 단계 파일 배열에 객체 하나를 넣으면 끝. 코드는 건드리지 않는다.

```ts
{
  id: 'm_new_event',            // 전체에서 유일
  stage: 'midlife',             // 또는 ['youth', 'midlife']
  when: { tierMin: { compassion: 2 } },   // 등장 조건 (생략 가능). 타입이 자동완성해준다
  weight: 10,                   // 추첨 가중치 (기본 10)
  text: '{name:은} 무언가를 보았다. {contractor:이} 웃었다.',
  choices: [
    { text: '다가간다', hint: '이 선택은 마음에 흔적을 남긴다',
      effects: { traits: { compassion: 6 }, affinity: 4 }, result: '…' },
    { text: '돌아선다', effects: { traits: { cold: 5 } } },
  ],
},
```

- 치환: `{name}` `{contractor}` `{district}` `{grade}` `{treasure}`. 조사는 `{name:은}` `{contractor:이}`처럼 쓰면 받침에 맞춰 붙는다.
- 선택지에 수치를 쓰지 않는다 (힌트에 숫자가 있으면 `npm run check`가 막는다).
- 마지막 한마디 선택지: `lastWord: { twisted: {...}, twistedResult: '...' }`.
- 추가한 뒤 `npm run check` → `npm run sim`으로 그 이벤트가 실제로 나오는지, 분포가 무너지지 않았는지 확인.

숫자 조정(상쇄 계수, 성향 배율, 대가, 뒤틀림 확률 등)은 `src/content/balance.ts` 한 곳에 있다.

## 배포

빌드 결과는 `dist/` 폴더 하나다. 아무 정적 호스팅에 올리면 된다.

**Cloudflare Pages**: 저장소 연결 → Framework preset `Vite` (또는 None) → Build command `npm run build` → Output directory `dist`.

**Vercel**: 저장소 import → Framework `Vite` 자동 감지 → 그대로 Deploy.

라우팅이 없는 단일 페이지라 별도 설정 파일은 필요 없다. Node 22 이상.

## 저장 데이터

localStorage 키 `contract-city:v1` 하나. 설정, 진행 중인 생애, 도감, 지난 생애(최근 50개). 형식을 바꾸면 `src/ui/storage.ts`의 `VERSION`을 올리고 `migrate()`에 변환을 넣는다.
