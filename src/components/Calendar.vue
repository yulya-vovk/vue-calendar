<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'

const props = defineProps<{
  date?: string
  locale?: 'ru' | 'en'
}>()

const emit = defineEmits<{
  (e: 'date-select', date: string): void
}>()

const currentLocale = ref<{ months: string[]; weekdays: string[] } | null>(null)

const loadLocale = async (locale: 'ru' | 'en') => {
  const mod = await import(`../locales/${locale}.json`)
  currentLocale.value = mod.default || mod
}

onMounted(() => {
  loadLocale(props.locale || 'ru')
  if (props.date) {
    const d = new Date(props.date)
    currentMonth.value = d.getMonth()
    currentYear.value = d.getFullYear()
  }
})

watch(() => props.locale, (newLocale) => {
  loadLocale(newLocale || 'ru')
})

const currentDate = ref<Date>(props.date ? new Date(props.date) : new Date())
const selectedDate = ref<Date | null>(props.date ? new Date(props.date) : null)

const currentMonth = ref(currentDate.value.getMonth())
const currentYear = ref(currentDate.value.getFullYear())

const currentMonthName = computed(() => {
  return currentLocale.value ? currentLocale.value.months[currentMonth.value] : ''
})
const weekdays = computed(() => {
  return currentLocale.value ? currentLocale.value.weekdays : []
})

const getFirstDayOfMonth = (year: number, month: number) => {
  return new Date(year, month, 1).getDay()
}

const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month + 1, 0).getDate()
}

const daysInMonth = computed(() => {
  const days: { date: Date; otherMonth: boolean }[] = []
  const firstDay = getFirstDayOfMonth(currentYear.value, currentMonth.value)
  const totalDays = getDaysInMonth(currentYear.value, currentMonth.value)

  const prevMonthDays = firstDay === 0 ? 6 : firstDay - 1
  const prevMonth = currentMonth.value === 0 ? 11 : currentMonth.value - 1
  const prevYear = currentMonth.value === 0 ? currentYear.value - 1 : currentYear.value
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth)

  for (let i = 0; i < prevMonthDays; i++) {
    days.push({
      date: new Date(prevYear, prevMonth, daysInPrevMonth - prevMonthDays + i + 1),
      otherMonth: true
    })
  }

  for (let day = 1; day <= totalDays; day++) {
    days.push({
      date: new Date(currentYear.value, currentMonth.value, day),
      otherMonth: false
    })
  }

  const total = days.length
  const nextDays = 42 - total
  const nextMonth = currentMonth.value === 11 ? 0 : currentMonth.value + 1
  const nextYear = currentMonth.value === 11 ? currentYear.value + 1 : currentYear.value

  for (let i = 1; i <= nextDays; i++) {
    days.push({
      date: new Date(nextYear, nextMonth, i),
      otherMonth: true
    })
  }

  return days
})

const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
}
const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
}

const isToday = (date: Date) => {
  const today = new Date()
  return date.toDateString() === today.toDateString()
}

const isSelected = (date: Date) => {
  return selectedDate.value && date.toDateString() === selectedDate.value.toDateString()
}

const selectDate = (date: Date) => {
  selectedDate.value = new Date(date)
  const formatted = selectedDate.value.toISOString().split('T')[0]
  emit('date-select', formatted)
}

onMounted(() => {
  if (props.date) {
    const d = new Date(props.date)
    currentMonth.value = d.getMonth()
    currentYear.value = d.getFullYear()
  }
})
</script>

<template>
  <div class="calendar">
    <div class="calendar-header">
      <button @click="prevMonth" class="nav-btn">←</button>
      <h3>{{ currentMonthName }} {{ currentYear }}</h3>
      <button @click="nextMonth" class="nav-btn">→</button>
    </div>

    <div class="weekdays">
      <span v-for="day in weekdays" :key="day">{{ day }}</span>
    </div>

    <div class="days">
      <div
        v-for="day in daysInMonth"
        :key="day.date.toISOString()"
        :class="['day', { 'today': isToday(day.date), 'selected': isSelected(day.date), 'other-month': day.otherMonth }]"
        @click="selectDate(day.date)"
      >
        {{ day.date.getDate() }}
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Modern calendar styles */
.calendar {
  width: 340px;
  margin: 0 auto;
  font-family: 'Segoe UI', 'Arial', sans-serif;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.12);
  padding: 24px 18px 18px 18px;
  transition: box-shadow 0.3s;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.calendar-header h3 {
  font-size: 1.3em;
  font-weight: 600;
  color: #333;
  margin: 0 12px;
  letter-spacing: 1px;
}

.nav-btn {
  background: #f5f5f5;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  font-size: 1.2em;
  color: #007bff;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.nav-btn:hover {
  background: #007bff;
  color: #fff;
}

.weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  font-weight: 600;
  margin-bottom: 8px;
  color: #888;
  font-size: 1em;
}
.weekdays span:nth-child(6),
.weekdays span:nth-child(7) {
  color: #e74c3c;
}

.days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.day {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 8px;
  font-size: 1.08em;
  background: #f8f9fa;
  color: #333;
  box-shadow: 0 1px 4px rgba(0,0,0,0.03);
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
  position: relative;
}
.day:hover {
  background: #e3eafc;
  color: #007bff;
  box-shadow: 0 2px 8px rgba(0,123,255,0.08);
}
.day.today {
  background: linear-gradient(90deg, #007bff 60%, #4f8cff 100%);
  color: #fff;
  font-weight: 600;
  box-shadow: 0 2px 12px rgba(0,123,255,0.15);
}
.day.selected {
  background: linear-gradient(90deg, #0056b3 60%, #007bff 100%);
  color: #fff;
  font-weight: 600;
  box-shadow: 0 2px 12px rgba(0,86,179,0.15);
}
.day:not(.today):not(.selected):nth-child(6),
.day:not(.today):not(.selected):nth-child(7) {
  color: #e74c3c;
}

.day.other-month {
  opacity: 0.5;
  pointer-events: auto;
}

@media (max-width: 400px) {
  .calendar {
    width: 100%;
    padding: 10px 2px 2px 2px;
  }
  .calendar-header h3 {
    font-size: 1em;
  }
  .day {
    height: 28px;
    font-size: 0.95em;
  }
}
</style>