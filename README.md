# Virtually

Монорепозиторий веб-приложения для видеозвонков и статического лендинга. Для работы нужны Node.js 24 и pnpm 12.3.4.

## Локальный запуск

```sh
pnpm install
```

| Команда            | Приложение       | Адрес                                             |
| ------------------ | ---------------- | ------------------------------------------------- |
| `pnpm dev`         | React и Vite     | [localhost:5173/app/](http://localhost:5173/app/) |
| `pnpm dev:landing` | Next.js, EN и RU | [localhost:3000](http://localhost:3000)           |

## Сборка и публикация

```sh
SITE_ORIGIN=https://example.com pnpm build:pwa
```

- `pnpm build` собирает приложение в `apps/web/dist` для `/app/`.
- `pnpm build:landing` экспортирует лендинг в `apps/landing/out` для `/` и `/ru/`.
- `pnpm build:pwa` запускает обе сборки. У каждого PWA свой манифест и кеш. После первого запуска онлайн интерфейсы доступны без сети. Для звонков нужно подключение.

`SITE_ORIGIN` задаёт публичный адрес для canonical, hreflang и карточек соцсетей. Храните его в `apps/landing/.env.local` по образцу `apps/landing/.env.example` или в переменной GitHub Actions `SITE_ORIGIN`. При смене домена пересоберите лендинг. Ссылки на `/app/` работают на текущем домене независимо от переменной.

Корневой `nginx.conf` обслуживает обе сборки на одном домене. Разместите проект в `/var/www/virtually` или обновите `root` и `alias` в серверной копии файла. Проверьте её через `nginx -t` перед перезагрузкой. Для установки PWA с публичного адреса нужен HTTPS.

## Проверки

GitHub Actions запускает отдельные workflow для [приложения](.github/workflows/web.yml) и [лендинга](.github/workflows/landing.yml) при push и pull request в `main` или `dev`. Результаты сборки сохраняются в артефактах `virtually-web` и `virtually-landing`.

Husky включается при `pnpm install`. Pre-commit запускает `lint-staged` для файлов, добавленных в коммит. Prettier форматирует файлы обоих проектов, а ESLint проверяет код обоих приложений (`pnpm lint` в `apps/web` и `apps/landing`).

## Инструменты линтинга

Общие самописные проверки живут в `packages/eslint-config` (`@virtually/eslint-config`): фабрики `fsdLayers`, `fsdBarrels`, `fsdWorkspace`, `noRestrictedImports` — ограничение слоёв FSD, публичных папок и бочек. Конфиги приложений подключают их и задают только правила готовых плагинов.

У каждого приложения свой `.prettierrc` (у лендинга двойные кавычки, у web одинарные) с `printWidth: 120` и сортировкой импортов через `@ianvs/prettier-plugin-sort-imports` по группам FSD-слоёв.

Для нового приложения берите конфиг по образцу `apps/web/eslint.config.js`; подробные правила — в глобальном скилле `lint-config`.
