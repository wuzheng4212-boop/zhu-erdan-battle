import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.zhuerdan.battle',
  appName: '朱二蛋大作战',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
  },
};

export default config;
