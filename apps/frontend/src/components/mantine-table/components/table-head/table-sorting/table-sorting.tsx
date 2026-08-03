import type { SortDirection } from '@tanstack/react-table';

import {
  IconChevronDown,
  IconChevronUp,
  IconSelector,
} from '@tabler/icons-react';
import { memo } from 'react';
interface TableSortingProps {
  sortDirection: SortDirection | false;
}
const TableSorting = ({ sortDirection }: TableSortingProps) => {
  if (sortDirection === 'asc') {
    return <IconChevronUp size={16} aria-hidden="true" />;
  }

  if (sortDirection === 'desc') {
    return <IconChevronDown size={16} aria-hidden="true" />;
  }

  return <IconSelector size={16} aria-hidden="true" />;
};

export default memo(TableSorting);
