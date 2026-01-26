# Test Project

Проект тестовый. Используется для демонстрации работы Laravel + Inertia + Vue 3.

## Требования

Для запуска проекта необходимы:

- Docker
- Docker Compose
- Node.js >= 20 (npm >= 10)

❗ Node.js используется ЛОКАЛЬНО для сборки frontend (Vite).
В контейнере Node.js не используется.

Рекомендуемая версия:
Node.js v20.x (LTS)

## Запуск проекта

### 1. Клонировать репозиторий

```bash
git clone https://github.com/51mpLeDev/test_fs_project.git
cd test_fs_project
```

### 2. Скопировать файл окружения

```bash
cp .env.example .env
```

Проверь параметры БД в `.env`:

```bash
DB_CONNECTION=pgsql
DB_HOST=postgres
DB_PORT=5432
DB_DATABASE=laravel
DB_USERNAME=laravel
DB_PASSWORD=secret
```

### 3. Собрать и запустить Docker-контейнеры

Команда полностью очистит окружение и поднимет проект с нуля
(выполняются миграции и сидеры):

```bash
docker-compose down -v --remove-orphans && docker-compose build --no-cache && docker-compose up
```

### 4. Установить frontend-зависимости и запустить dev-сервер

Node.js должен быть установлен ЛОКАЛЬНО (версия >= 20).

```bash
npm install
npm run dev
```

### 5. Открыть проект в браузере

http://localhost:8080

## Работа с базой данных

Запуск всех сидеров:

```bash
php artisan db:seed
```

Полный сброс базы данных с сидерами:

```bash
php artisan migrate:fresh --seed
```

## Тестирование

Запуск тестов:

```bash
php artisan test
```

## Примечания

- Проект является тестовым
- Не предназначен для production
- Node.js требуется только для frontend (Vite)
- Node.js не используется внутри Docker-контейнеров

## Стек

- Laravel
- Inertia.js
- Vue 3
- Vite
- PostgreSQL
- Nginx
- Docker
