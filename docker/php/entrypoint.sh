#!/bin/sh
set -e

echo "⏳ Waiting for Postgres..."

until php -r "
try {
    new PDO(
        'pgsql:host=postgres;port=5432;dbname=laravel',
        'laravel',
        'secret'
    );
} catch (Exception \$e) {
    exit(1);
}
"; do
    sleep 2
done

echo "✅ Postgres is ready"

php artisan migrate --force
php artisan db:seed --force

exec "$@"
