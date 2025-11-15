class UsersPage {
    constructor() {
        this.usersTable = document.getElementById('usersTable');
        this.usersTableBody = document.getElementById('usersTableBody');
        this.usersCount = document.getElementById('usersCount');
        this.noUsers = document.getElementById('noUsers');
        this.loadingMessage = document.getElementById('loadingMessage');

        this.init();
    }

    async init() {
        await this.loadUsers();
        this.addTableAnimations();
    }

    async loadUsers() {
        try {
            this.showLoading();

            const response = await fetch('/api/users');
            const result = await response.json();

            if (result.success) {
                setTimeout(() => {
                    this.displayUsers(result.users);
                }, 1000);
            } else {
                throw new Error(result.message);
            }

        } catch (error) {
            console.error('Ошибка загрузки пользователей:', error);
            this.showError('🌧️ Не удалось загрузить список участников');
        } finally {
            this.hideLoading();
        }
    }

    displayUsers(users) {
        this.usersCount.textContent = users.length;
        this.usersCount.style.animation = 'pulse 1s ease-in-out';

        if (users.length === 0) {
            this.showNoUsers();
            return;
        }

        this.usersTableBody.innerHTML = users.map((user, index) => `
            <tr style="animation-delay: ${index * 0.1}s">
                <td>${user.id}</td>
                <td>${this.escapeHtml(user.username)}</td>
                <td>${this.escapeHtml(user.email)}</td>
                <td>${user.fullName ? this.escapeHtml(user.fullName) : '🌿 Не указано'}</td>
                <td>${new Date(user.registrationDate).toLocaleString('ru-RU')}</td>
            </tr>
        `).join('');

        this.showUsersTable();
        this.animateTableRows();
    }

    animateTableRows() {
        const rows = this.usersTableBody.querySelectorAll('tr');
        rows.forEach((row, index) => {
            row.style.animation = `tableRowAppear 0.6s ease-out ${index * 0.1}s both`;
        });
    }

    addTableAnimations() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes tableRowAppear {
                0% {
                    transform: translateX(-50px);
                    opacity: 0;
                }
                100% {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }

    escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    showLoading() {
        this.loadingMessage.style.display = 'block';
        this.usersTable.style.display = 'none';
        this.noUsers.style.display = 'none';
    }

    hideLoading() {
        this.loadingMessage.style.display = 'none';
    }

    showUsersTable() {
        this.usersTable.style.display = 'table';
        this.noUsers.style.display = 'none';
    }

    showNoUsers() {
        this.usersTable.style.display = 'none';
        this.noUsers.style.display = 'block';
    }

    showError(message) {
        // Создаем красивый alert для ошибки
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #ff6b6b, #e74c3c);
            color: white;
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 10px 25px rgba(231, 76, 60, 0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease-out;
        `;
        errorDiv.textContent = message;

        document.body.appendChild(errorDiv);

        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }
}

// Глобальная функция для обновления списка
function refreshUsers() {
    const refreshBtn = document.querySelector('.refresh-btn');
    refreshBtn.innerHTML = '🔄 Загрузка...';
    refreshBtn.disabled = true;

    if (window.usersPage) {
        window.usersPage.loadUsers().then(() => {
            setTimeout(() => {
                refreshBtn.innerHTML = '🔄 Обновить список';
                refreshBtn.disabled = false;

                // Анимация успешного обновления
                refreshBtn.style.background = 'linear-gradient(135deg, #7cfc00, #2e8b57)';
                setTimeout(() => {
                    refreshBtn.style.background = 'linear-gradient(135deg, #4682b4, #4169e1)';
                }, 1000);
            }, 500);
        });
    }
}

// Добавляем стили для анимации ошибки
const errorStyle = document.createElement('style');
errorStyle.textContent = `
    @keyframes slideInRight {
        0% { transform: translateX(100%); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(errorStyle);

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    window.usersPage = new UsersPage();
});