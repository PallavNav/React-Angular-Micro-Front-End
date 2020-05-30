import { registerApplication, start } from 'single-spa'

registerApplication(
  'vue', 
  () => import('./src/vue/vue.app.js'),
  () => location.pathname === "/react" ? false : true
);

registerApplication(
  'react',
  () => import('./src/react/main.app.js'),
  () => location.pathname === "/vue"  ? false : true
);

registerApplication(
  'angularjs',
  () => import('./src/angularjs/es5-app.js'),
  () => true
);

registerApplication(
  'angular',
  () => import('./src/angular/index.js'),
  () => true
);

start();