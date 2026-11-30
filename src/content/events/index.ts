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

export { FILLERS } from './filler';
export const EVENTS: EventDef[] = [...childhood, ...youth, ...youngAdult, ...midlife, ...elder, ...special, ...more, ...society, ...kinds, ...hidden, ...bonds];
