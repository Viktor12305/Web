const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, '../../data/users.json');

// Создаем папку data если её нет
const dataDir = path.dirname(USERS_FILE);
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Создаем файл users.json если его нет
if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2), 'utf8');
}

function getAllUsers() {
    try {
        const data = fs.readFileSync(USERS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Ошибка чтения файла пользователей:', error);
        return [];
    }
}

function saveUser(user) {
    try {
        const users = getAllUsers();
        users.push(user);
        fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
        return true;
    } catch (error) {
        console.error('Ошибка сохранения пользователя:', error);
        return false;
    }
}

function userExists(username, email) {
    const users = getAllUsers();
    return users.some(user =>
        user.username === username || user.email === email
    );
}

module.exports = {
    getAllUsers,
    saveUser,
    userExists
};