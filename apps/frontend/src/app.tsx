import { memo } from 'react';

import ConfigProvider from '@/config';
import Router from '@/router';

function App() {
  return (
    <ConfigProvider>
      <Router />
    </ConfigProvider>
  );
}

export default memo(App);
