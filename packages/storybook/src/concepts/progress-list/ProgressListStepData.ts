import type { ReactNode } from 'react';

export type ProgressListStatus = 'checked' | 'warning' | 'error' | 'pending';
export interface ProgressListStepBase {
  label: string;
  status: ProgressListStatus;
  dateTime?: string; // ISO 8601, voor het dateTime-attribuut van <time>
  dateLabel?: string; // voor leesbare tekst (bijv. 10 mei, 2026). Formatteren buiten comp (bv. met Intl.DateTimeFormat)
  current?: boolean;
  body?: ReactNode;
  bodyVariant?: 'checked' | 'warning' | 'error' | 'pending';
}

export interface ProgressListStepData extends ProgressListStepBase {
  substeps?: ProgressListSubStepData[];
}

export interface ProgressListSubStepData extends ProgressListStepBase {}
