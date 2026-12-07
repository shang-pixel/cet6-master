import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cet6master.app',
  appName: '六级通 CET-6',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#F7F5F0',
    allowMixedContent: false,
  },
};

export default config;
