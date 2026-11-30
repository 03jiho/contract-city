// 새 단계 파일을 만들면 여기에 한 줄 추가.
import type { EventDef } from '../../engine/types';
import { childhood } from './childhood';
import { youth } from './youth';
import { youngAdult } from './young-adult';
import { midlife } from './midlife';
import { elder } from './elder';
import { special } from './special';

export { FILLERS } from './filler';
export const EVENTS: EventDef[] = [...childhood, ...youth, ...youngAdult, ...midlife, ...elder, ...special];
