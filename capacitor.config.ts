import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.flowboard.app',
  appName: 'Flowboard',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 0,
      backgroundColor: '#0a0a0f',
      androidScaleType: 'FIT_CENTER',
      showSpinner: false,
    },
  },
};

export default config;
