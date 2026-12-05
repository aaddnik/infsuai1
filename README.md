# Котейня — лендинг уютной кофейни

Статический одностраничный сайт кофейни «Котейня»: семантическая вёрстка,
адаптивная вёрстка, доступность и производительность по бюджету.

## Стек
- Чистый HTML5 + CSS3 (без сборщика и фреймворков).
- Нативный JavaScript (прогрессивное улучшение — страница работает и без JS).
- Внешние ресурсы: Google Fonts (DM Sans + Playfair Display), изображения Unsplash,
  встроенная карта OpenStreetMap.

## Структура проекта
```
/
├── index.html               каноническая страница
├── manifest.webmanifest     web-app manifest (иконка, theme-color, standalone)
├── robots.txt               правила индексации
├── sitemap.xml              карта сайта
├── assets/
│   ├── css/styles.css       токены → база → a11y → компоненты → адаптив → печать
│   ├── js/main.js           бургер-меню: aria, Esc, управление фокусом, debounce
│   └── img/favicon.svg      favicon
├── plans/optimization-plan.md   архитектурный план и статус реализации
└── archive/index1.html      прежняя альтернативная версия (выведена из обращения)
```

## Возможности
- **Семантика:** `header`, `nav`, `main`, `section`, `article`, `blockquote`, `footer`, один `h1`.
- **Доступность:** skip-link, `:focus-visible`, `aria-*`, закрытие меню по `Esc`,
  управление фокусом, скрытые декоративные эмодзи, рейтинг как `role="img"` с подписью.
- **Производительность:** LCP-изображение с `preload` + `fetchpriority`, `srcset/sizes`,
  `loading="lazy"`, `decoding="async"`, `width/height` (защита от CLS),
  `@supports` fallback для `backdrop-filter`, lazy-карта.
- **SEO:** canonical, Open Graph, Twitter Card, JSON-LD `CafeOrCoffeeShop`
  (адрес, geo, часы, рейтинг, меню), robots.txt, sitemap.xml.
- **Иконки:** единый SVG-спрайт (`<symbol>` + `<use>`), без дублирования разметки.
- **Темы печати:** print-стили.

## Локальный запуск
Открыть `index.html` в браузере или поднять простой сервер:
```
python -m http.server 8080
```
Затем перейти на `http://localhost:8080/`.

## Чек-лист качества
- [ ] Lighthouse: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95
- [ ] CLS < 0.1, LCP < 2.5s (мобильный профиль)
- [ ] Полная клавиатурная навигация, меню закрывается по Esc
- [ ] Валидация W3C, проверка контраста (WCAG AA)
