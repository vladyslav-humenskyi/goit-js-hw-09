# goit-js-hw-09

Домашня робота №9 блоку **JavaScript** курсу GoIT: галерея зображень із
модальним вікном і форма зворотного звʼязку, що зберігає введені дані в
`localStorage`. Проєкт зібраний на [Vite](https://vite.dev/).

Жива сторінка: <https://vladyslav-humenskyi.github.io/goit-js-hw-09/>

## Сторінки

### Головна — `src/index.html`

Навігація з посиланнями на галерею та форму.

### Галерея — `src/1-gallery.html`

- Розмітка девʼяти зображень створюється з масиву обʼєктів у
  `src/js/1-gallery.js`.
- Клік по мініатюрі відкриває велике зображення в модальному вікні бібліотеки
  [GLightbox](https://github.com/biati-digital/glightbox). Гортання зациклене.

### Форма — `src/2-form.html`

- Під час введення значення полів `email` і `message` (без пробілів по краях)
  записуються в `localStorage` за ключем `feedback-form-state`.
- Після перезавантаження сторінки збережені дані повертаються в поля.
- Якщо під час надсилання хоча б одне поле порожнє, зʼявляється повідомлення
  `Fill please all fields`.
- Якщо обидва поля заповнені, дані виводяться в консоль, а форма і сховище
  очищуються. На сервер нічого не надсилається.

## Запуск

Потрібен Node.js 20.19+ або 22.12+.

```bash
npm install     # встановити залежності
npm run dev     # дев-сервер, зазвичай http://localhost:5173
npm run build   # продакшн-збірка в dist/
npm run preview # локальний перегляд зібраної версії
```

## Структура

```text
src/
├── index.html        # головна сторінка з навігацією
├── 1-gallery.html    # сторінка галереї
├── 2-form.html       # сторінка форми
├── css/
│   └── styles.css    # стилі всіх сторінок
└── js/
    ├── 1-gallery.js  # логіка галереї
    └── 2-form.js     # логіка форми
```

Кожен `.html`-файл у корені `src/` автоматично потрапляє у збірку (див.
`vite.config.js`).

## Дизайн

Стилі форми та її станів узято з
[макета у Figma](https://www.figma.com/design/fdSDWW3WJ8iocI666vcE9n/HW-JavaScript--Copy-?node-id=3-992)
(сторінка Homework 9). Шрифт Montserrat підключено через Google Fonts.

## Деплой

Після кожного пушу в гілку `main` GitHub Actions
(`.github/workflows/deploy.yml`) збирає проєкт і публікує його на GitHub Pages.
Для цього в **Settings → Pages → Source** має бути обрано **GitHub Actions**.
