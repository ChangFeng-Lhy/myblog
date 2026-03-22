import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/router'
import backgroundImage from './assets/background.jpg'
document.documentElement.style.setProperty('--bg-image-url', `url(${backgroundImage})`)

createApp(App).use(router).mount('#app')
