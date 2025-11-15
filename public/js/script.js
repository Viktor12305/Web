class RegistrationForm {
    constructor() {
        this.form = document.getElementById('registrationForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.btnText = this.submitBtn.querySelector('.btn-text');
        this.btnLoading = this.submitBtn.querySelector('.btn-loading');
        this.messageDiv = document.getElementById('message');

        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.setupValidation();
        this.addInputAnimations();
    }

    setupValidation() {
        const inputs = this.form.querySelectorAll('input[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
            input.addEventListener('focus', () => this.animateField(input));
        });
    }

    addInputAnimations() {
        const inputs = this.form.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('mouseenter', () => {
                input.style.transform = 'translateY(-2px)';
            });
            input.addEventListener('mouseleave', () => {
                if (document.activeElement !== input) {
                    input.style.transform = 'translateY(0)';
                }
            });
        });
    }

    animateField(field) {
        field.style.transform = 'translateY(-2px) scale(1.02)';
        setTimeout(() => {
            if (document.activeElement !== field) {
                field.style.transform = 'translateY(0) scale(1)';
            }
        }, 3000);
    }

    validateField(field) {
        this.clearFieldError(field);

        if (!field.value.trim()) {
            this.showFieldError(field, '🌱 Это поле обязательно для заполнения');
            return false;
        }

        if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                this.showFieldError(field, '🌸 Введите корректный email адрес');
                return false;
            }
        }

        if (field.type === 'password' && field.value.length < 6) {
            this.showFieldError(field, '🔑 Пароль должен содержать минимум 6 символов');
            return false;
        }

        this.showFieldSuccess(field);
        return true;
    }

    showFieldError(field, message) {
        field.classList.add('error');
        const errorSpan = document.getElementById(field.id + 'Error');
        if (errorSpan) {
            errorSpan.textContent = message;
            errorSpan.style.color = '#e74c3c';
        }
    }

    showFieldSuccess(field) {
        field.classList.remove('error');
        field.style.borderColor = '#2e8b57';
        field.style.background = 'rgba(46, 139, 87, 0.1)';

        setTimeout(() => {
            if (!field.classList.contains('error')) {
                field.style.borderColor = '#e8f5e8';
                field.style.background = 'rgba(248, 255, 248, 0.8)';
            }
        }, 2000);
    }

    clearFieldError(field) {
        field.classList.remove('error');
        const errorSpan = document.getElementById(field.id + 'Error');
        if (errorSpan) {
            errorSpan.textContent = '';
        }
    }

    validateForm() {
        let isValid = true;
        const inputs = this.form.querySelectorAll('input[required]');

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    async handleSubmit(e) {
        e.preventDefault();

        if (!this.validateForm()) {
            this.showMessage('🍃 Пожалуйста, исправьте ошибки в форме', 'error');
            return;
        }

        this.setLoading(true);

        try {
            const formData = new FormData(this.form);
            const data = Object.fromEntries(formData);

            // Анимация отправки
            this.animateSubmit();

            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (result.success) {
                this.showMessage('🎉 ' + result.message, 'success');
                this.celebrateSuccess();
                this.form.reset();

                // Показываем информацию о пользователе
                setTimeout(() => {
                    this.showUserInfo(result.user);
                }, 1500);
            } else {
                this.showMessage('🌧️ ' + result.message, 'error');
            }

        } catch (error) {
            console.error('Ошибка:', error);
            this.showMessage('⚡ Произошла ошибка при отправке формы', 'error');
        } finally {
            this.setLoading(false);
        }
    }

    animateSubmit() {
        const btn = this.submitBtn;
        btn.style.background = 'linear-gradient(135deg, #ffd700 0%, #ff6b6b 100%)';
        setTimeout(() => {
            if (!btn.disabled) {
                btn.style.background = 'linear-gradient(135deg, #2e8b57 0%, #228b22 100%)';
            }
        }, 500);
    }

    celebrateSuccess() {
        // Создаем летающие листья для празднования
        for (let i = 0; i < 10; i++) {
            this.createCelebrationLeaf();
        }
    }

    createCelebrationLeaf() {
        const leaf = document.createElement('div');
        leaf.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: #7cfc00;
            border-radius: 50% 0 50% 50%;
            pointer-events: none;
            z-index: 1000;
            top: 50%;
            left: 50%;
            animation: celebrationLeaf 2s ease-out forwards;
        `;

        document.body.appendChild(leaf);

        setTimeout(() => {
            leaf.remove();
        }, 2000);
    }

    setLoading(loading) {
        if (loading) {
            this.submitBtn.disabled = true;
            this.btnText.style.display = 'none';
            this.btnLoading.style.display = 'inline';
            this.submitBtn.style.background = 'linear-gradient(135deg, #87ceeb 0%, #4682b4 100%)';
        } else {
            this.submitBtn.disabled = false;
            this.btnText.style.display = 'inline';
            this.btnLoading.style.display = 'none';
            this.submitBtn.style.background = 'linear-gradient(135deg, #2e8b57 0%, #228b22 100%)';
        }
    }

    showMessage(message, type) {
        this.messageDiv.textContent = message;
        this.messageDiv.className = `message ${type}`;
        this.messageDiv.style.display = 'block';

        // Автоматически скрываем успешные сообщения
        if (type === 'success') {
            setTimeout(() => {
                this.messageDiv.style.display = 'none';
            }, 5000);
        }
    }

    showUserInfo(user) {
        const userInfo = `
🌿 Добро пожаловать в наше сообщество!

🌸 Имя пользователя: ${user.username}
📧 Email: ${user.email}
🌳 Полное имя: ${user.fullName || 'Не указано'}
📅 Дата присоединения: ${new Date(user.registrationDate).toLocaleString('ru-RU')}

🎉 Теперь вы часть нашего природного сообщества!
        `.trim();

        // Создаем красивый alert с анимацией
        this.createNatureAlert(userInfo);
    }

    createNatureAlert(message) {
        const alertDiv = document.createElement('div');
        alertDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0);
            background: linear-gradient(135deg, #2e8b57, #228b22);
            color: white;
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            z-index: 10000;
            max-width: 400px;
            text-align: center;
            animation: alertAppear 0.5s ease-out forwards;
            border: 3px solid #7cfc00;
        `;

        alertDiv.innerHTML = `
            <div style="font-size: 3em; margin-bottom: 15px;">🌿</div>
            <div style="white-space: pre-line; line-height: 1.6; font-size: 16px;">${message}</div>
            <button onclick="this.parentElement.remove()" style="
                margin-top: 20px;
                padding: 10px 25px;
                background: #7cfc00;
                border: none;
                border-radius: 10px;
                color: #2e8b57;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
            " onmouseover="this.style.transform='scale(1.1)'" 
            onmouseout="this.style.transform='scale(1)'">
                Понятно 🌟
            </button>
        `;

        document.body.appendChild(alertDiv);

        // Добавляем стили для анимации alert
        const style = document.createElement('style');
        style.textContent = `
            @keyframes alertAppear {
                0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
                70% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
                100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
            }
            @keyframes celebrationLeaf {
                0% { transform: translate(-50%, -50%) scale(0) rotate(0deg); opacity: 1; }
                100% { transform: translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) scale(1) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    new RegistrationForm();
});