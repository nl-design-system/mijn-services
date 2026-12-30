import { IconCheck, IconExclamationMark, IconX } from '@tabler/icons-react';
import type { Icon as TablerIcon } from '@tabler/icons-react';
import { Icon } from '@utrecht/component-library-react';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import '@utrecht/icon-css/dist/index.css';
import type { ProgressListStatus } from './ProgressListStepData';
// pending & current hebben getallen - via symbol? Of ook een Icon voor consistentie? Vragen bij Robbert

// DH Process Steps gebruikt aparte Step Marker import, maar die mist bepaalde accessibility dingen.
// Opties: step marker verbeteren en die gebruiken? Of Progress List deze eigen Dot gebruiken?

// op dit moment geen forwardRef (= niet nodig denk ik? naar dot miss overkill, bij step mogelijk wel van meerwaarde)

export interface DotProps {
  status: ProgressListStatus;
  current?: boolean;
  symbol?: ReactNode;
  subStep?: boolean;
}

const statusIcons: Partial<Record<ProgressListStatus, TablerIcon>> = {
  checked: IconCheck,
  error: IconX,
  warning: IconExclamationMark,
};

const statusTexts: Record<ProgressListStatus, string> = {
  checked: 'Voltooid',
  warning: 'Let op',
  error: 'Fout',
  pending: 'Nog niet gestart',
};

export function Dot({ current, status, symbol, subStep = false }: DotProps) {
  const StatusIcon = statusIcons[status];
  const statusText = statusTexts[status];

  return (
    <span
      className={clsx(
        'denhaag-progress-list__dot',
        { 'denhaag-progress-list__dot--sub': subStep },
        { 'denhaag-progress-list__dot--current': current },
        `denhaag-progress-list__dot--${status}`,
      )}
    >
      {symbol !== undefined ? (
        <span aria-hidden="true">{symbol}</span>
      ) : (
        StatusIcon &&
        !subStep && (
          <Icon>
            <StatusIcon />
          </Icon>
        )
      )}
      <span className="denhaag-progress-list__sr-only denhaag-progress-list__sr-pause">{statusText}:</span>
      <span className="denhaag-progress-list__sr-only"> </span>
    </span>
  );
}
