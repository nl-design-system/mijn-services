import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import clsx from 'clsx';
import { Dot } from './Dot';
import type { ProgressListStepBase } from './ProgressListStepData';
import { Icon } from '@utrecht/component-library-react';
import { IconChevronDown } from '@tabler/icons-react';
import '@utrecht/icon-css/dist/index.css';

// zelfde refactor als in SubStep
export interface StepProps extends ComponentPropsWithoutRef<'li'>, ProgressListStepBase {
  className?: string;
  // current?: boolean;
  static?: boolean;
  open?: boolean;
  number?: number; // number ook via icon op te halen + same size maken, geen apart number (if voor axe dan miss https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-posinset)
}

export const Step = forwardRef<HTMLLIElement, StepProps>(function Step(
  {
    className,
    current,
    label,
    status,
    dateTime,
    dateLabel,
    body, // Krijgt een body op stapniveau ook een gekleurd vlak?
    bodyVariant,
    static: isStatic,
    open,
    number,
    children,
    ...restProps
  },
  forwardedRef,
) {
  const isExpandable = Boolean(dateTime || body || children);
  const renderStatic = isStatic || !isExpandable;

  return (
    <li
      ref={forwardedRef}
      aria-current={current ? 'step' : undefined}
      className={clsx('denhaag-progress-list__step', `denhaag-progress-list__step--${status}`, className)}
      {...restProps}
    >
      {renderStatic ? (
        <div className="denhaag-progress-list__step-row denhaag-progress-list__step-row--static">
          <span className="denhaag-progress-list__marker">
            <Dot status={status} current={current} accessibleText="TODO" symbol={number} />{' '}
            {/* TODO: icon ipv symbol */}
          </span>
          <span className="denhaag-progress-list__content">
            <span className="denhaag-progress-list__label">{label}</span>
          </span>
        </div>
      ) : (
        <details className="denhaag-progress-list__step-row" open={open}>
          <summary className="denhaag-progress-list__step-row-button">
            <span className="denhaag-progress-list__marker">
              <Dot status={status} current={current} accessibleText="TODO" symbol={number} />
            </span>
            <span className="denhaag-progress-list__content">
              <span className="denhaag-progress-list__label">{label}</span>
            </span>
            <span className="denhaag-progress-list__chevron">
              <Icon>
                <IconChevronDown />
              </Icon>
            </span>
          </summary>
          {(dateTime || body) && (
            <div className="denhaag-progress-list__content">
              {dateTime && (
                <p className="denhaag-progress-list__date">
                  <time dateTime={dateTime}>{dateLabel ?? dateTime}</time>
                </p>
              )}
              {body && (
                <div
                  className={clsx(
                    'denhaag-progress-list__body',
                    `denhaag-progress-list__body--${bodyVariant ?? status}`,
                  )}
                >
                  {body}
                </div>
              )}
            </div>
          )}
          {children && (
            <ol className="denhaag-progress-list__substeps" role="list">
              {children}
            </ol>
          )}
        </details>
      )}
    </li>
  );
});
Step.displayName = 'Step';
