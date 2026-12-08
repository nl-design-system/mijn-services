import clsx from 'clsx';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
import './style.css';
import './index.scss';

export type ProgressListProps = ComponentPropsWithoutRef<'ol'>;

export const ProgressList = forwardRef<HTMLOListElement, ProgressListProps>(function ProgressList(
  { className, children, ...restProps },
  forwardedRef,
) {
  return (
    <ol ref={forwardedRef} role="list" className={clsx('denhaag-progress-list', className)} {...restProps}>
      {children}
    </ol>
  );
});
ProgressList.displayName = 'ProgressList';
