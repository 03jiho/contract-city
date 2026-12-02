// 표지·홈 배경: 밤의 하이델. 모두 코드로 그린다(외부 이미지 없음).
//   하늘(별·붉은 기운의 달) → 언덕 위 금빛 회랑의 첨탑 → 계약소 거리의 시계탑 → 재의 골목 굴뚝과 연기
//   → 맨 앞, 붉게 달아오른 이름 없는 우물과 그 가장자리에 선 그림자가 둘인 사람.
// 창문은 깜빡이고(.win), 안개는 흐르고(.fog), 재가 떠다닌다(title.ts에서 입자를 얹는다).
import { rand } from '../engine/rng';

type Rng = { rng: number };
const between = (r: Rng, a: number, b: number) => a + rand(r) * (b - a);
const W = 1600;
const H = 900;

/** 지붕선 하나: 왼쪽에서 오른쪽으로 건물 실루엣을 쌓고, 창문 좌표를 돌려준다 */
function skyline(r: Rng, base: number, hMin: number, hMax: number, wMin: number, wMax: number, roof: 'flat' | 'gable', winChance: number) {
  let d = `M0 ${H}L0 ${base}`;
  const wins: [number, number][] = [];
  for (let x = 0; x < W; ) {
    const w = between(r, wMin, wMax);
    const top = base - between(r, hMin, hMax);
    if (roof === 'gable') d += `L${x.toFixed(0)} ${top.toFixed(0)}L${(x + w / 2).toFixed(0)} ${(top - w * 0.45).toFixed(0)}L${(x + w).toFixed(0)} ${top.toFixed(0)}`;
    else d += `L${x.toFixed(0)} ${top.toFixed(0)}L${(x + w).toFixed(0)} ${top.toFixed(0)}`;
    for (let wy = top + 14; wy < base - 10; wy += 22) for (let wx = x + 8; wx < x + w - 10; wx += 16) if (rand(r) < winChance) wins.push([wx, wy]);
    x += w + between(r, 0, 6);
  }
  d += `L${W} ${base}L${W} ${H}Z`;
  return { d, wins };
}

/** 지난 생들이 남긴 도시 상태(world_*)에 따라 배경이 달라진다 */
export interface SceneOpts {
  world?: string[];
}

export function citySceneSvg(seed = 1177, opts: SceneOpts = {}): string {
  const r: Rng = { rng: seed | 0 };
  const world = opts.world ?? [];
  const ruined = world.includes('world_ruined'); // 무너진 도시: 꺾인 첨탑, 꺼진 창, 붉은 하늘
  const sealed = world.includes('world_sealed'); // 봉인된 우물: 식은 푸른 빛
  const throne = world.includes('world_throne'); // 새 왕좌: 언덕 위 금빛
  // 별
  let stars = '';
  for (let i = 0; i < 140; i++) {
    const x = between(r, 0, W).toFixed(0);
    const y = between(r, 0, H * 0.55).toFixed(0);
    const s = between(r, 0.4, 1.6).toFixed(2);
    const tw = rand(r) < 0.3 ? ` class="star tw" style="animation-delay:${between(r, 0, 6).toFixed(1)}s"` : ' class="star"';
    stars += `<circle cx="${x}" cy="${y}" r="${s}" opacity="${between(r, 0.25, 0.9).toFixed(2)}"${tw}/>`;
  }
  // 금빛 회랑: 언덕 위 첨탑들
  let spires = '';
  const gWins: [number, number][] = [];
  for (let i = 0; i < 11; i++) {
    const cx = 560 + i * 48 + between(r, -10, 10);
    const broken = ruined && rand(r) < 0.6;
    const top = 300 + Math.abs(i - 5) * 22 + between(r, -18, 18) + (broken ? between(r, 60, 130) : 0);
    const w = between(r, 16, 30);
    const tip = broken ? `L${(cx + between(r, -14, 14)).toFixed(0)} ${(top - between(r, 8, 24)).toFixed(0)}` : `L${cx.toFixed(0)} ${(top - between(r, 50, 120)).toFixed(0)}`;
    spires += `M${(cx - w / 2).toFixed(0)} 470L${(cx - w / 2).toFixed(0)} ${top.toFixed(0)}${tip}L${(cx + w / 2).toFixed(0)} ${top.toFixed(0)}L${(cx + w / 2).toFixed(0)} 470Z`;
    for (let wy = top + 20; wy < 450; wy += 28) if (rand(r) < (ruined ? 0.12 : 0.5)) gWins.push([cx - 2, wy]);
  }
  const hill = 'M380 520Q600 420 800 430Q1000 420 1220 520L1220 560L380 560Z';
  // 계약소 거리, 재의 골목
  const reg = skyline(r, 600, 60, 150, 50, 110, 'flat', ruined ? 0.03 : 0.12);
  const ash = skyline(r, 700, 40, 110, 40, 80, 'gable', ruined ? 0.02 : 0.06);
  // 굴뚝과 연기
  let chimneys = '';
  let smoke = '';
  for (let i = 0; i < 9; i++) {
    const x = between(r, 40, W - 40);
    const y = between(r, 600, 640);
    chimneys += `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="10" height="60"/>`;
    smoke += `<path class="smoke" style="animation-delay:${between(r, 0, 8).toFixed(1)}s" d="M${(x + 5).toFixed(0)} ${y.toFixed(0)}q-14 -40 6 -80q18 -40 -4 -90"/>`;
  }
  const win = (pts: [number, number][], cls: string, w = 5, h = 7) =>
    pts.map(([x, y]) => `<rect class="win ${cls}" x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w}" height="${h}" style="animation-delay:${between(r, 0, 9).toFixed(1)}s"/>`).join('');

  return `<svg class="city-scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs>
    <linearGradient id="cs-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#050407"/><stop offset="0.55" stop-color="${ruined ? '#1e0b0a' : '#120b0d'}"/><stop offset="0.8" stop-color="${ruined ? '#4a1a10' : '#2a1512'}"/><stop offset="1" stop-color="${ruined ? '#5a2010' : '#3a1a14'}"/>
    </linearGradient>
    <radialGradient id="cs-moonglow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#e0644f" stop-opacity="0.35"/><stop offset="1" stop-color="#e0644f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="cs-well" cx="0.5" cy="0.35" r="0.6">
      <stop offset="0" stop-color="${sealed ? '#8fb8e0' : '#ff5a32'}" stop-opacity="${sealed ? 0.7 : 0.95}"/><stop offset="0.45" stop-color="${sealed ? '#2a4a6a' : '#9c2414'}" stop-opacity="0.7"/><stop offset="1" stop-color="#1a0806" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="cs-throne" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#f0d9a8" stop-opacity="0.55"/><stop offset="1" stop-color="#f0d9a8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cs-fog" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a1a18" stop-opacity="0"/><stop offset="0.5" stop-color="#3a2420" stop-opacity="0.45"/><stop offset="1" stop-color="#2a1a18" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#cs-sky)"/>
  <g class="stars" fill="#efe6d8">${stars}</g>
  <circle cx="935" cy="165" r="220" fill="url(#cs-moonglow)"/>
  <circle class="moon" cx="935" cy="165" r="58" fill="#eadfcf"/>
  <circle cx="955" cy="154" r="58" fill="#c4432f" opacity="0.18"/>
  <rect class="fog f1" x="-200" y="250" width="2000" height="90" fill="url(#cs-fog)"/>
  <path d="${hill}" fill="#140d0e"/>
  ${throne ? '<circle class="throne-glow" cx="800" cy="300" r="120" fill="url(#cs-throne)"/>' : ''}
  <path class="gilded" d="${spires}" fill="#120c0d"/>
  ${win(gWins, 'gold', 4, 6)}
  <g class="registry">
    <path d="${reg.d}" fill="#0d0909"/>
    <path d="M770 610V400L756 400L800 300L844 400L830 400V610Z" fill="#0d0909"/>
    <path class="belfry" d="M786 452V430Q800 412 814 430V452Z" fill="${ruined ? '#2a1410' : '#c98a3c'}" opacity="0.55"/>
    <path d="M794 448Q794 436 800 434Q806 436 806 448Z" fill="#0d0909"/>
    <rect class="win amber" x="796" y="500" width="8" height="12"/>
    ${win(reg.wins, 'amber')}
  </g>
  <rect class="fog f2" x="-200" y="560" width="2000" height="110" fill="url(#cs-fog)"/>
  <g class="ash">
    <g class="smokes" fill="none" stroke="#6a544c" stroke-width="12" stroke-linecap="round" opacity="0.28">${smoke}</g>
    <g fill="#080606">${chimneys}</g>
    <path d="${ash.d}" fill="#080606"/>
    ${win(ash.wins, 'ember', 5, 6)}
  </g>
  <g class="well">
    <rect x="0" y="760" width="${W}" height="140" fill="#050404"/>
    <ellipse class="well-glow" cx="800" cy="800" rx="330" ry="70" fill="url(#cs-well)"/>
    <ellipse cx="800" cy="800" rx="250" ry="44" fill="#120504"/>
    <ellipse cx="800" cy="800" rx="250" ry="44" fill="none" stroke="#3a1a14" stroke-width="5"/>
    ${sealed ? '<ellipse cx="800" cy="800" rx="200" ry="32" fill="none" stroke="#8fb8e0" stroke-width="2" stroke-dasharray="10 8" opacity="0.6"/><ellipse cx="800" cy="800" rx="150" ry="24" fill="none" stroke="#8fb8e0" stroke-width="1.5" opacity="0.5"/>' : ''}
    <path d="M700 790L688 900M736 794L726 900M870 794L880 900M904 790L916 900" stroke="#2a1410" stroke-width="5"/>
    <path d="M694 830H732M690 862H730M874 830H912M878 862H918" stroke="#2a1410" stroke-width="4"/>
  </g>
  <g class="watcher">
    <ellipse cx="1080" cy="788" rx="9" ry="9" fill="#050404"/>
    <path d="M1068 828Q1070 800 1080 796Q1090 800 1092 828Z" fill="#050404"/>
    <path d="M1074 828L1240 846L1250 852L1074 834Z" fill="#000" opacity="0.7"/>
    <path class="other-shadow" d="M1086 830L1180 870L1196 878L1084 838Z" fill="#3a0d08" opacity="0.75"/>
  </g>
  <rect class="fog f3" x="-200" y="740" width="2000" height="120" fill="url(#cs-fog)"/>
</svg>`;
}
