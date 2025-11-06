import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { useStore } from './../stores/store';

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)

const store = useStore(pinia)
const savedLocale = localStorage.getItem('user-locale') as 'ru' | 'en'
if (savedLocale) {
  store.setLocale(savedLocale)
}

app.mount('#app')