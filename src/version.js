// Version tracking for Blue/Green deployment
export const APP_VERSION = {
  version: 'v1.0.0',
  deployment: process.env.VERSION || 'blue',
  buildDate: new Date().toISOString(),
  commit: process.env.GITHUB_SHA || 'local',
};

// Display version in console
console.log('E-Commerce App Version:', APP_VERSION);

export default APP_VERSION;
