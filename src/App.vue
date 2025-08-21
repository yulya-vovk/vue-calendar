<template>
  <div class="app">
    <h1>Календарь</h1>
    <Calendar
      :date="initialDate"
      :locale="locale"
      @date-select="onDateSelect"
    />
    <p>Выбрано: {{ selected }}</p>
    <button @click="locale = locale === 'ru' ? 'en' : 'ru'">
      Сменить язык ({{ locale === 'ru' ? 'EN' : 'RU' }})
    </button>
  </div>
</template>

<script setup lang="ts">
import Calendar from './components/Calendar.vue'
import { ref } from 'vue'

const initialDate = '2025-04-10'
const selected = ref('')
const locale = ref<'ru' | 'en'>('ru')

const onDateSelect = (date: string) => {
  selected.value = date
}
</script>

<style>
.app {
  padding: 20px;
  text-align: center;
}
</style>