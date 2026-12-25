import type { SessionIconTone } from '../model/session-icon.const';
import type { FC, SVGProps } from 'react';

export interface ISessionIconRule {
  pattern: RegExp;
  icon: FC<SVGProps<SVGSVGElement>>;
  tone: SessionIconTone;
}

export interface ISessionIconMatch {
  icon: FC<SVGProps<SVGSVGElement>>;
  tone: SessionIconTone;
}
