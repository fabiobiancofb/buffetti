import {
  ActionIcon,
  Text,
  Transition,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core';
import { IconMoon, IconSun } from '@tabler/icons-react';
import dayjs from 'dayjs';
import { memo } from 'react';

import { version } from '@/../package.json';
import { env } from '@/config/env';

import dark from '../../../assets/dark.png';
import light from '../../../assets/light.png';
import classes from './navbar.module.css';
import NavigationMenu from './navigation-menu';

interface NavBarProps {
  collapsed: boolean;
}
const NavBar = ({ collapsed }: NavBarProps) => {
  const { toggleColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', {
    getInitialValueInEffect: true,
  });

  return (
    <div className={classes.navbar}>
      <div className={classes.logoContainer}>
        {computedColorScheme === 'dark' ? (
          <img src={dark} alt="logo" className={classes.logoSmall} />
        ) : (
          <img src={light} alt="logo" className={classes.logoSmall} />
        )}
      </div>
      <div className={classes.navigation}>
        <NavigationMenu collapsed={collapsed} />
      </div>

      <Transition
        mounted={!collapsed}
        transition="fade"
        duration={200}
        keepMounted
      >
        {(styles) => (
          <div className={classes.footer} style={styles}>
            <Text size="xs">
              Versione:{' '}
              <Text span c="primary" fw={600}>
                {version}
              </Text>
            </Text>

            <Text fz="xs">
              Ultimo agg:{' '}
              <Text span c="primary" fw={600} fz="xs">
                {dayjs(env.VITE_LAST_UPDATE).format('DD/MM/YYYY HH:mm')}
              </Text>
            </Text>
          </div>
        )}
      </Transition>

      <ActionIcon
        variant="outline"
        aria-label="Toggle color scheme"
        onClick={toggleColorScheme}
        w={35}
        h={35}
        mt="sm"
        mb="sm"
      >
        {computedColorScheme === 'dark' ? (
          <IconSun size={16} />
        ) : (
          <IconMoon size={16} />
        )}
      </ActionIcon>
    </div>
  );
};
export default memo(NavBar);
