# 1. База (один раз)
psql -U postgres -c "CREATE DATABASE lumia_db WITH ENCODING 'UTF8' TEMPLATE template0;"
psql -U postgres -d lumia_db -f server/schema.sql

# 2. Сервер
cd server
cp .env.example .env     # Windows: copy .env.example .env,ь и JWT_SECRET
npm install
npm start                # Сервер запущен на http://localhost:3001

# 3. Сайт (в другом терминале, из корня проекта)
npm run dev