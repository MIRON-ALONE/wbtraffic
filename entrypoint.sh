set -e

echo "⏳ Waiting for Postgres..."
until nc -z db 5432; do
  sleep 1
done

echo "migrations..."
npx knex migrate:latest

echo "Start app"
yarn run start:prod