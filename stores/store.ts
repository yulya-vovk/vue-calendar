import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

type Locale = 'ru' | 'en'
type Translations = {
  months: string[]
  weekdays: string[]
}

const messages: Record<Locale, Translations> = {
  ru: {
    months: [
      'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ],
    weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
  },
  en: {
    months: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ],
    weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
  }
}

export const useStore = defineStore('i18n', () => {
  const locale = ref<Locale>('ru')

  const current = computed(() => messages[locale.value])

  function setLocale(newLocale: Locale) {
    locale.value = newLocale
    localStorage.setItem('user-locale', newLocale)
  }

  return {
    locale,
    current,
    setLocale
  }
})