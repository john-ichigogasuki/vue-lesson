// import './assets/main.css'

// import { createApp } from 'vue'
// import App from './App.vue'

// createApp(App).mount('#app')

import { createApp } from "vue";
import App from './App.vue';

const app = createApp(App);
app.mount('#app'); // CSSのような記述方法をとる。別のファイルに存在するappのところに表示をする。すでに記述がある場合は上書き。
