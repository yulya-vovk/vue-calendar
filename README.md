

# Vue Calendar

![Демо календаря](docs/screenshot.png)

**Vue Calendar** — современный адаптивный компонент календаря на Vue 3 и TypeScript. Поддерживает локализацию (русский/английский), выбор даты, навигацию по месяцам, визуальное выделение дней вне текущего месяца, а также кроссбраузерную и мобильную верстку.

## Основные возможности
- Переключение месяцев
- Выбор даты с выделением
- Локализация: русский и английский
- Адаптивная и кроссбраузерная верстка
- Визуальное выделение дней вне текущего месяца (полупрозрачность)
- Легкая настройка стилей

---

A modern, responsive calendar component built with Vue 3 and TypeScript. Supports localization (Russian/English), date selection, and beautiful adaptive design for all major browsers (Chrome, Firefox, Safari, Edge).

## Features
- Month navigation
- Date selection with highlight
- Localization: Russian and English
- Responsive and cross-browser layout
- Visual distinction for days outside the current month
- Customizable styles

## Demo
<!-- Optionally add a demo screenshot or gif here -->

## Getting Started

### Prerequisites
- Node.js >= 16
- npm or yarn

### Installation
Clone the repository and install dependencies:
```sh
npm install
```

### Run Development Server
```sh
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage
The main calendar component is in `src/components/Calendar.vue`.
You can use it in your app as follows:
```vue
<template>
	<Calendar :date="'2025-04-10'" :locale="'ru'" @date-select="onDateSelect" />
</template>
<script setup lang="ts">
import Calendar from './components/Calendar.vue'
const onDateSelect = (date: string) => {
	// handle selected date
}
</script>
```

## Localization
- Russian: `src/locales/ru.json`
- English: `src/locales/en.json`

## Customization
You can easily change styles in `src/components/Calendar.vue` or extend functionality as needed.

## Browser Support
- Chrome
- Firefox
- Safari
- Edge

## License
MIT

## Author
Julia
