// 앱 아이콘 생성: npm run icons → public/icon-192.png, icon-512.png
// 그림: 어두운 바탕 위의 사람 하나, 그리고 발밑의 그림자 두 개 (자기 것 하나, 계약체의 것 하나).
// 의존성 없이 PNG를 직접 인코딩한다 (zlib.deflate + zlib.crc32, Node 22+).
import { mkdirSync, writeFileSync } from 'node:fs';
import { crc32, deflateSync } from 'node:zlib';

const BG = [13, 11, 10];
const FIGURE = [217, 209, 199];
const SHADOW_A = [176, 138, 90]; // 자기 그림자
const SHADOW_B = [140, 59, 50]; // 계약체의 그림자

/** 0~1 좌표계. 마스커블 안전 영역(가운데 80%) 안에만 그린다. */
function colorAt(x: number, y: number): number[] {
  const inEllipse = (cx: number, cy: number, rx: number, ry: number) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  if (inEllipse(0.5, 0.33, 0.075, 0.075)) return FIGURE; // 머리
  if (y > 0.43 && inEllipse(0.5, 0.58, 0.11, 0.17)) return FIGURE; // 몸
  if (inEllipse(0.62, 0.77, 0.17, 0.045)) return SHADOW_A;
  if (inEllipse(0.36, 0.78, 0.17, 0.045)) return SHADOW_B;
  return BG;
}

function png(size: number): Buffer {
  const SS = 4; // 슈퍼샘플링 (안티에일리어싱)
  const stride = size * 3 + 1;
  const raw = Buffer.alloc(size * stride); // 각 행 첫 바이트 = 필터 0
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const acc = [0, 0, 0];
      for (let sy = 0; sy < SS; sy++)
        for (let sx = 0; sx < SS; sx++) {
          const c = colorAt((px + (sx + 0.5) / SS) / size, (py + (sy + 0.5) / SS) / size);
          for (let i = 0; i < 3; i++) acc[i] += c[i];
        }
      const o = py * stride + 1 + px * 3;
      for (let i = 0; i < 3; i++) raw[o + i] = Math.round(acc[i] / (SS * SS));
    }
  }
  const chunk = (type: string, data: Buffer) => {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body));
    return Buffer.concat([len, body, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // 비트 깊이
  ihdr[9] = 2; // RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

mkdirSync('public', { recursive: true });
writeFileSync('public/icon-192.png', png(192));
writeFileSync('public/icon-512.png', png(512));
console.log('public/icon-192.png, public/icon-512.png 생성');
