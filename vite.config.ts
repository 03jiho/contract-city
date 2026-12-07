import { defineConfig } from 'vite';

// 홈 화면 맨 아래의 희미한 숫자: 빌드한 시각(한국 시간) MMDD·HHmm. 라벨 없이 두어 만든 사람만 알아본다 (배포 반영 확인용)
const build = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
  .format(new Date())
  .replace(/^\d{4}-(\d\d)-(\d\d) (\d\d):(\d\d)$/, '$1$2·$3$4');

export default defineConfig({
  define: { __BUILD__: JSON.stringify(build) },
});
