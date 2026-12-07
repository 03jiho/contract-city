// 새 단계 파일을 만들면 여기에 한 줄 추가.
import type { EventDef } from '../../engine/types';
import { childhood } from './childhood';
import { youth } from './youth';
import { youngAdult } from './young-adult';
import { midlife } from './midlife';
import { elder } from './elder';
import { special } from './special';
import { more } from './more';
import { society } from './society';
import { kinds } from './kinds';
import { hidden } from './hidden';
import { bonds } from './bonds';
import { calamity } from './calamity';
import { talks } from './talks';
import { lives } from './lives';
import { shadows } from './shadows';
import { toll } from './toll';
import { secrets } from './secrets';
import { everyday } from './everyday';
import { factions } from './factions';
import { houses } from './houses';
import { journey } from './journey';
import { journey2 } from './journey2';
import { promises } from './promises';
import { ancient } from './ancient';
import { royal } from './royal';
import { risette } from './risette';
import { depth } from './depth';
import { threads } from './threads';

export { FILLERS } from './filler';
// houses는 lives보다 앞: 가문의 강제 사건이 핏줄 장면보다 먼저 온다
// calamity가 맨 앞: 같은 단계의 다른 forced 이벤트보다 먼저 일어난다
export const EVENTS: EventDef[] = [...calamity, ...childhood, ...youth, ...youngAdult, ...midlife, ...elder, ...special, ...more, ...society, ...kinds, ...hidden, ...bonds, ...talks, ...houses, ...lives, ...shadows, ...toll, ...secrets, ...everyday, ...factions, ...journey, ...journey2, ...promises, ...ancient, ...royal, ...risette, ...depth, ...threads];
