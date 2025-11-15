const express = require('express');
const path = require('path');
const { getAllUsers, saveUser, userExists } = require('../utils/fileManager');

const router = express.Router();

// Главная страница с формой регистрации
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../views/reg.html'));
});

// Страница со списком пользователей
router.get('/users', (req, res) => {
    res.sendFile(path.join(__dirname, '../../views/usr.html'));
});

// API для получения списка пользователей
router.get('/api/users', (req, res) => {
    try {
        const users = getAllUsers();
        res.json({
            success: true,
            users: users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Ошибка при получении пользователей'
        });
    }
});

// Обработка регистрации
router.post('/api/register', (req, res) => {
    try {
        const { username, email, password, fullName } = req.body;

        // Валидация
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Пожалуйста, заполните все обязательные поля'
            });
        }

        // Проверка email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Введите корректный email адрес'
            });
        }

        // Проверка на существующего пользователя
        if (userExists(username, email)) {
            return res.status(400).json({
                success: false,
                message: 'Пользователь с таким именем или email уже существует'
            });
        }

        // Создание нового пользователя
        const newUser = {
            id: Date.now(),
            username: username.trim(),
            email: email.trim(),
            password: password,
            fullName: fullName ? fullName.trim() : '',
            registrationDate: new Date().toISOString()
        };

        // Сохранение пользователя
        const saved = saveUser(newUser);

        if (saved) {
            res.json({
                success: true,
                message: 'Регистрация прошла успешно!',
                user: {
                    id: newUser.id,
                    username: newUser.username,
                    email: newUser.email,
                    fullName: newUser.fullName,
                    registrationDate: newUser.registrationDate
                }
            });
        } else {
            res.status(500).json({
                success: false,
                message: 'Ошибка при сохранении пользователя'
            });
        }

    } catch (error) {
        console.error('Ошибка регистрации:', error);
        res.status(500).json({
            success: false,
            message: 'Внутренняя ошибка сервера'
        });
    }
});

module.exports = router;