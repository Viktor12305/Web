const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const userRoutes = require('./src/routes/usr');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Устанавливаем обработку HTML файлов
app.set('view engine', 'html');
app.engine('html', require('fs').readFileSync);

// Маршруты
app.use('/', userRoutes);

// Запуск сервера
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
    console.log(`📝 Форма регистрации: http://localhost:${PORT}/`);
    console.log(`👥 Список пользователей: http://localhost:${PORT}/usr`);
});