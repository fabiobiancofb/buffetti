import { Menu } from '@mantine/core';
import { IconTrash } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

interface DeleteMenuItemProps {
  onClick: () => void;
  label?: string;
}

export default function DeleteMenuItem({
  onClick,
  label,
}: DeleteMenuItemProps) {
  const { t } = useTranslation();

  return (
    <Menu.Item
      c="var(--mantine-color-red-3)"
      className="delete-menu-item"
      leftSection={<IconTrash size={16} />}
      onClick={onClick}
    >
      {label ?? t('common.delete')}
    </Menu.Item>
  );
}
