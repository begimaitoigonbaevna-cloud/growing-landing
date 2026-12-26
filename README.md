# Growing Landing — Лабораторная работа №15

Адаптивный лендинг с модульной архитектурой на **ES Modules**, асинхронной загрузкой локальных JSON-данных (`data/*.json`) и внешнего API блога (`JSONPlaceholder`), состояниями `loading` / `empty` / `error` + `retry`, сохранением состояния в `localStorage` / `sessionStorage` и публикацией на GitHub Pages.

## Технологии
- HTML5, CSS3 / SCSS
- JavaScript (ES Modules: `type="module"`, `async/await`, `Promise.allSettled`)
- Fetch API (`data/projects.json`, `data/services.json`, `data/reviews.json`, `https://jsonplaceholder.typicode.com`)
- `localStorage` и `sessionStorage`
- Git, GitHub, GitHub Pages

## Структура модулей
- `js/main.js` — точка входа, разовая инициализация UI-модулей и независимый запуск `reload()` и `loadBlog()`
- `js/api.js` — обёртки `loadJSON()` и `requestJSON()` с проверкой HTTP-статусов
- `js/storage.js` — ключи и безопасное чтение/запись/удаление из хранилищ
- `js/content.js` — загрузка локальных разделов (`projects`, `services`, `reviews`), состояния и кнопки `Retry`
- `js/blog.js` — раздел блога: поиск, фильтр по автору, пагинация по 6 карточек, кэш и дедупликация комментариев
- `js/projects.js` — фильтрация, сортировка, избранное, восстановление фильтров до первого рендера
- `js/services.js` — карточки услуг и выбор услуги в форме обратной связи
- `js/reviews.js` — слайдер отзывов и управление интервалом
- `js/theme.js` — переключение светлой/тёмной темы
- `js/faq.js` — аккордеон FAQ с `aria-expanded`
- `js/form.js` — валидация формы, черновик сообщения, счётчик символов

## Функционал
- Независимая инициализация локальных разделов и блога (ошибка `Blog` не блокирует остальные секции).
- Поиск по заголовку и фильтрация по автору в блоге со сбросом лимита на 6 записей и кнопкой «Показать ещё».
- Ленивая загрузка комментариев с кэшированием (`commentsCache`) и защитой от дублей (`commentsInFlight`).
- Обработка `loading`, `empty`, `error` и повторная загрузка (`Retry`) без дублирования обработчиков.
- Сохранение темы, фильтров проектов, избранного, черновика формы и счётчика визитов вкладки.

