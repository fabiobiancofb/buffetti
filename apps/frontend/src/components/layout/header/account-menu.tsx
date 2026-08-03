import { ActionIcon, Menu } from '@mantine/core';
import { IconLogout, IconUserCircle } from '@tabler/icons-react';
import { Link as RouterLink } from 'react-router';

import { useAuth } from '@/store/auth/auth.store';

export default function AccountMenu() {
  const logout = useAuth((state) => state.logout);
  return (
    <Menu trigger="hover">
      <Menu.Target>
        <ActionIcon
          variant="light"
          c="textTitle"
          bg="bgPrimaryLight"
          size="md"
          aria-label="Menu account"
        >
          <IconUserCircle size={18} />
        </ActionIcon>
      </Menu.Target>

      <Menu.Dropdown miw={120}>
        <Menu.Item
          leftSection={<IconUserCircle size={16} />}
          component={RouterLink}
          to="/profile"
        >
          Profilo
        </Menu.Item>
        <Menu.Item
          c="var(--mantine-color-red-3)"
          className="delete-menu-item"
          leftSection={<IconLogout size={16} />}
          onClick={() => {
            logout(true);
          }}
        >
          Esci
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
