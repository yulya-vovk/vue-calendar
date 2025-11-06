
<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="app">
    <h1>Календарь</h1>
    <Calendar 
      :date="initialDate"
       @date-select="onDateSelect"
     />
    <p>Выбрано: {{ selected }}</p>
    <button @click="toggleLocale">
      Сменить язык ({{ store.locale === 'ru' ? 'EN' : 'RU' }})
    </button>
  </div>
</template>

<script setup lang="ts">
import Calendar from './components/Calendar.vue'
import { ref } from 'vue'
import { useStore } from '../stores/store'

const initialDate = new Date()
const selected = ref<string | null>('')
const store = useStore()

const onDateSelect = (date: string) => {
  selected.value = date
}

const toggleLocale = () => {
  store.setLocale(store.locale === 'ru' ? 'en' : 'ru')
}
</script>

<style>
.app {
  padding: 20px;
  text-align: center;
}
</style>