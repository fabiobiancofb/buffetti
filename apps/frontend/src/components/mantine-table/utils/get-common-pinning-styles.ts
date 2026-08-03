import type { Column, RowData } from '@tanstack/react-table';
import type { CSSProperties } from 'react';

import parseCSSVarId from './parse-css-var-id';

/**
 * Get the common pinning styles for a column
 */
export const getCommonPinningStyles = <TData extends RowData, TValue = unknown>(
  column: Column<TData, TValue>,
): CSSProperties => {
  const isPinned = column.getIsPinned();

  const widthStyles: CSSProperties = {
    minWidth: `max(calc(var(--col-${parseCSSVarId(
      column.id,
    )}-size) * 1px), ${column.columnDef.minSize ?? 30}px)`,
    width: `calc(var(--col-${parseCSSVarId(column.id)}-size) * 1px)`,
    //For grid layout
    // flex: `${
    //   [0, false].includes(column.columnDef.grow!)
    //     ? 0
    //     : `var(--col-${parseCSSVarId(column.id)}-size)`
    // } 0 auto`,
    // oxlint-disable-next-line no-implicit-coercion
    //For flex layout
    // oxlint-disable-next-line no-implicit-coercion
    flex: `${+(column.columnDef.grow || 0)} 0 auto`,
  };

  const pinnedStyles: CSSProperties = isPinned
    ? {
        position: 'sticky',
        left: isPinned === 'left' ? `${column.getStart('left')}px` : undefined,
        right:
          isPinned === 'right' ? `${column.getAfter('right')}px` : undefined,
        opacity: 0.95,
        zIndex: 2,
      }
    : {};

  return {
    display: 'flex',
    backgroundColor: 'var(--mantine-color-bgDefault-0)',
    position: 'relative',
    paddingLeft: 'var(--mantine-spacing-xs)',
    paddingRight: 'var(--mantine-spacing-xs)',
    ...pinnedStyles,
    ...widthStyles,
  };
};
