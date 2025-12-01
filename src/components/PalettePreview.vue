<template>
  <div class="palette-preview">
    <div class="preview-header">
      <h3>🎮 ПРЕВЬЮ ИНТЕРФЕЙСА</h3>
      <div class="preview-controls">
        <button @click="toggleTheme" class="theme-toggle-btn">
          {{ isDarkTheme ? '☀️ Светлая тема' : '🌙 Темная тема' }}
        </button>
      </div>
    </div>
    
    <div class="preview-content" :class="{ 'dark-mode': isDarkTheme, 'light-mode': !isDarkTheme }">
      
      <!-- 1. Кнопки -->
      <div class="preview-section">
        <h4>🎯 Кнопки</h4>
        <div class="buttons-demo">
          <button class="demo-btn primary-btn" :style="primaryButtonStyle">
            Основная кнопка
          </button>
          <button class="demo-btn secondary-btn" :style="secondaryButtonStyle">
            Вторичная кнопка
          </button>
          <button class="demo-btn outline-btn" :style="outlineButtonStyle">
            Контурная кнопка
          </button>
        </div>
      </div>
      
      <!-- 2. Карточка -->
      <div class="preview-section">
        <h4>�� Карточка</h4>
        <div class="card-demo" :style="cardStyle">
          <div class="card-header">
            <h5>Заголовок карточки</h5>
          </div>
          <div class="card-body">
            <p>Пример текста в карточке. Этот текст использует цвета из вашей палитры.</p>
            <div class="card-footer">
              <button class="card-action-btn" :style="actionButtonStyle">
                🚀 Действие
              </button>
              <span class="card-meta">2 минуты назад</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 3. Типографика -->
      <div class="preview-section">
        <h4>📝 Типографика</h4>
        <div class="typography-demo" :style="textStyle">
          <h1>Заголовок H1</h1>
          <h2>Подзаголовок H2</h2>
          <p>Основной текст параграфа с демонстрацией цветовой схемы. Используются цвета из вашей палитры для создания гармоничного дизайна интерфейса.</p>
          <p class="text-small">Мелкий текст для подписей и комментариев.</p>
          <p class="text-muted">Приглушенный текст для второстепенной информации.</p>
        </div>
      </div>
      
      <!-- 4. Элементы формы -->
      <div class="preview-section">
        <h4>📋 Элементы формы</h4>
        <div class="form-demo">
          <div class="form-group">
            <label :style="labelStyle">Текстовое поле:</label>
            <input 
              type="text" 
              placeholder="Введите текст..." 
              class="form-input"
              :style="inputStyle"
            />
          </div>
          <div class="form-group">
            <label :style="labelStyle">Выпадающий список:</label>
            <select class="form-select" :style="inputStyle">
              <option>Выберите опцию</option>
              <option>Опция 1</option>
              <option>Опция 2</option>
              <option>Опция 3</option>
            </select>
          </div>
          <div class="form-checkboxes">
            <label class="checkbox-label">
              <input type="checkbox" class="form-checkbox" :style="checkboxStyle" />
              <span>Чекбокс 1</span>
            </label>
            <label class="checkbox-label">
              <input type="checkbox" class="form-checkbox" :style="checkboxStyle" checked />
              <span>Чекбокс 2 (выбран)</span>
            </label>
          </div>
          <div class="form-radios">
            <label class="radio-label">
              <input type="radio" name="demo-radio" class="form-radio" :style="radioStyle" />
              <span>Радио 1</span>
            </label>
            <label class="radio-label">
              <input type="radio" name="demo-radio" class="form-radio" :style="radioStyle" checked />
              <span>Радио 2 (выбран)</span>
            </label>
          </div>
        </div>
      </div>
      
      <!-- 5. Уведомления -->
      <div class="preview-section">
        <h4>🔔 Уведомления</h4>
        <div class="notifications-demo">
          <div class="notification success" :style="notificationSuccessStyle">
            <span class="notification-icon">✅</span>
            <div class="notification-content">
              <strong>Успешно!</strong>
              <p>Операция выполнена успешно.</p>
            </div>
          </div>
          <div class="notification warning" :style="notificationWarningStyle">
            <span class="notification-icon">⚠️</span>
            <div class="notification-content">
              <strong>Внимание!</strong>
              <p>Требуется подтверждение действия.</p>
            </div>
          </div>
          <div class="notification error" :style="notificationErrorStyle">
            <span class="notification-icon">❌</span>
            <div class="notification-content">
              <strong>Ошибка!</strong>
              <p>Не удалось выполнить операцию.</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 6. Навигация -->
      <div class="preview-section">
        <h4>🧭 Навигация</h4>
        <div class="nav-demo" :style="navStyle">
          <nav class="demo-nav">
            <a href="#" class="nav-link active" :style="navLinkStyle">Главная</a>
            <a href="#" class="nav-link" :style="navLinkStyle">О нас</a>
            <a href="#" class="nav-link" :style="navLinkStyle">Услуги</a>
            <a href="#" class="nav-link" :style="navLinkStyle">Контакты</a>
          </nav>
        </div>
      </div>
      
    </div>
    
    <div class="preview-footer">
      <p class="footer-note">
        <small>Переключите тему, чтобы увидеть как цвета работают в разных условиях освещения.</small>
      </p>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { colorUtils } from '../utils/colorUtils';

export default {
  name: 'PalettePreview',
  props: {
    colors: {
      type: Array,
      required: true,
      default: () => []
    }
  },
  
  setup(props) {
    const isDarkTheme = ref(false);
    
    // Получаем цвет из палитры или дефолтный
    const getColor = (index) => {
      return props.colors[index] || getDefaultColor(index);
    };
    
    const getDefaultColor = (index) => {
      const defaults = ['#6c63ff', '#4a44c4', '#ff6584', '#36d1dc', '#5b86e5'];
      return defaults[index] || '#6c63ff';
    };
    
    // Проверяем, нужно ли использовать светлый текст
    const shouldUseLightText = (hexColor) => {
      return colorUtils.getBrightness(hexColor) < 128;
    };
    
    // Функция для получения текстового цвета на основе фона
    const getTextColor = (backgroundColor) => {
      return shouldUseLightText(backgroundColor) ? '#ffffff' : '#000000';
    };
    
    // Функция для осветления цвета
    const lightenColor = (hexColor, percent) => {
      const rgb = colorUtils.hexToRgb(hexColor);
      if (!rgb) return hexColor;
      
      const r = Math.min(255, rgb.r + (255 - rgb.r) * percent / 100);
      const g = Math.min(255, rgb.g + (255 - rgb.g) * percent / 100);
      const b = Math.min(255, rgb.b + (255 - rgb.b) * percent / 100);
      
      return colorUtils.rgbToHex(Math.round(r), Math.round(g), Math.round(b));
    };
    
    // Функция для затемнения цвета
    const darkenColor = (hexColor, percent) => {
      const rgb = colorUtils.hexToRgb(hexColor);
      if (!rgb) return hexColor;
      
      const r = Math.max(0, rgb.r * (1 - percent / 100));
      const g = Math.max(0, rgb.g * (1 - percent / 100));
      const b = Math.max(0, rgb.b * (1 - percent / 100));
      
      return colorUtils.rgbToHex(Math.round(r), Math.round(g), Math.round(b));
    };
    
    const toggleTheme = () => {
      isDarkTheme.value = !isDarkTheme.value;
    };
    
    // Вычисляемые стили для элементов
    
    // Фон для контейнера
    const containerStyle = computed(() => ({
      backgroundColor: isDarkTheme.value ? '#1a1a2e' : '#ffffff',
      color: isDarkTheme.value ? '#ffffff' : '#000000'
    }));
    
    // Основная кнопка
    const primaryButtonStyle = computed(() => {
      const bgColor = getColor(0);
      return {
        backgroundColor: bgColor,
        color: getTextColor(bgColor),
        border: `2px solid ${darkenColor(bgColor, 20)}`
      };
    });
    
    // Вторичная кнопка
    const secondaryButtonStyle = computed(() => {
      const bgColor = getColor(1);
      return {
        backgroundColor: bgColor,
        color: getTextColor(bgColor),
        border: `1px solid ${darkenColor(bgColor, 30)}`
      };
    });
    
    // Контурная кнопка
    const outlineButtonStyle = computed(() => {
      const borderColor = getColor(2);
      return {
        backgroundColor: 'transparent',
        color: isDarkTheme.value ? '#ffffff' : '#000000',
        border: `2px solid ${borderColor}`
      };
    });
    
    // Карточка
    const cardStyle = computed(() => {
      const bgColor = isDarkTheme.value 
        ? darkenColor(getColor(3), 80) 
        : lightenColor(getColor(3), 90);
      const borderColor = isDarkTheme.value 
        ? lightenColor(getColor(3), 20) 
        : getColor(3);
      
      return {
        backgroundColor: bgColor,
        color: isDarkTheme.value ? '#e2e8f0' : '#2d3748',
        border: `1px solid ${borderColor}`,
        borderLeft: `4px solid ${getColor(0)}`
      };
    });
    
    // Кнопка действия в карточке
    const actionButtonStyle = computed(() => {
      const bgColor = getColor(2);
      return {
        backgroundColor: bgColor,
        color: getTextColor(bgColor)
      };
    });
    
    // Текст
    const textStyle = computed(() => ({
      color: isDarkTheme.value ? '#e2e8f0' : '#2d3748'
    }));
    
    // Метки форм
    const labelStyle = computed(() => ({
      color: isDarkTheme.value ? '#cbd5e0' : '#4a5568'
    }));
    
    // Поля ввода
    const inputStyle = computed(() => {
      const borderColor = isDarkTheme.value 
        ? lightenColor(getColor(4), 30) 
        : getColor(4);
      
      return {
        backgroundColor: isDarkTheme.value ? '#2d3748' : '#ffffff',
        color: isDarkTheme.value ? '#e2e8f0' : '#2d3748',
        border: `1px solid ${borderColor}`
      };
    });
    
    // Чекбоксы и радио
    const checkboxStyle = computed(() => ({
      accentColor: getColor(0)
    }));
    
    const radioStyle = computed(() => ({
      accentColor: getColor(1)
    }));
    
    // Уведомления
    const notificationSuccessStyle = computed(() => ({
      backgroundColor: isDarkTheme.value ? 'rgba(46, 204, 113, 0.15)' : 'rgba(46, 204, 113, 0.1)',
      border: `1px solid ${lightenColor('#2ecc71', 30)}`,
      color: isDarkTheme.value ? '#2ecc71' : '#27ae60'
    }));
    
    const notificationWarningStyle = computed(() => ({
      backgroundColor: isDarkTheme.value ? 'rgba(243, 156, 18, 0.15)' : 'rgba(243, 156, 18, 0.1)',
      border: `1px solid ${lightenColor('#f39c12', 30)}`,
      color: isDarkTheme.value ? '#f39c12' : '#d68910'
    }));
    
    const notificationErrorStyle = computed(() => ({
      backgroundColor: isDarkTheme.value ? 'rgba(231, 76, 60, 0.15)' : 'rgba(231, 76, 60, 0.1)',
      border: `1px solid ${lightenColor('#e74c3c', 30)}`,
      color: isDarkTheme.value ? '#e74c3c' : '#c0392b'
    }));
    
    // Навигация
    const navStyle = computed(() => ({
      backgroundColor: isDarkTheme.value ? '#2d3748' : lightenColor(getColor(0), 95),
      borderBottom: `2px solid ${getColor(0)}`
    }));
    
    const navLinkStyle = computed(() => ({
      color: isDarkTheme.value ? '#e2e8f0' : '#2d3748'
    }));
    
    return {
      isDarkTheme,
      toggleTheme,
      containerStyle,
      primaryButtonStyle,
      secondaryButtonStyle,
      outlineButtonStyle,
      cardStyle,
      actionButtonStyle,
      textStyle,
      labelStyle,
      inputStyle,
      checkboxStyle,
      radioStyle,
      notificationSuccessStyle,
      notificationWarningStyle,
      notificationErrorStyle,
      navStyle,
      navLinkStyle
    };
  }
};
</script>

<style scoped>
.palette-preview {
  margin-top: 40px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.2);
}

.preview-header {
  background: linear-gradient(135deg, #6c63ff, #4a44c4);
  padding: 20px 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.preview-header h3 {
  margin: 0;
  color: white;
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.theme-toggle-btn {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  backdrop-filter: blur(10px);
}

.theme-toggle-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.preview-content {
  padding: 30px;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.preview-content.light-mode {
  background-color: #ffffff;
  color: #2d3748;
}

.preview-content.dark-mode {
  background-color: #1a202c;
  color: #e2e8f0;
}

.preview-section {
  margin-bottom: 35px;
  padding-bottom: 25px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.preview-content.dark-mode .preview-section {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.preview-section:last-child {
  margin-bottom: 0;
  border-bottom: none;
}

.preview-section h4 {
  margin: 0 0 20px 0;
  font-size: 1.2rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Кнопки */
.buttons-demo {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  align-items: center;
}

.demo-btn {
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 160px;
  text-align: center;
  border: none;
  outline: none;
}

.demo-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.demo-btn:active {
  transform: translateY(0);
}

/* Карточка */
.card-demo {
  max-width: 400px;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.card-header {
  padding: 20px;
  border-bottom: 1px solid currentColor;
  opacity: 0.8;
}

.card-header h5 {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 600;
}

.card-body {
  padding: 20px;
}

.card-body p {
  margin: 0 0 20px 0;
  line-height: 1.6;
  font-size: 15px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-action-btn {
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  border: none;
  font-weight: 500;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-action-btn:hover {
  opacity: 0.9;
  transform: translateX(3px);
}

.card-meta {
  font-size: 12px;
  opacity: 0.7;
}

/* Типографика */
.typography-demo h1 {
  margin: 0 0 15px 0;
  font-size: 2.5rem;
  font-weight: 700;
  line-height: 1.2;
}

.typography-demo h2 {
  margin: 0 0 15px 0;
  font-size: 2rem;
  font-weight: 600;
  line-height: 1.3;
}

.typography-demo p {
  margin: 0 0 15px 0;
  line-height: 1.7;
  font-size: 16px;
}

.typography-demo .text-small {
  font-size: 14px;
  opacity: 0.8;
}

.typography-demo .text-muted {
  font-size: 14px;
  opacity: 0.6;
  font-style: italic;
}

/* Формы */
.form-demo {
  max-width: 400px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  font-size: 14px;
}

.form-input,
.form-select {
  width: 100%;
  padding: 12px 15px;
  border-radius: 8px;
  font-size: 15px;
  transition: all 0.3s ease;
  outline: none;
}

.form-input:focus,
.form-select:focus {
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.2);
}

.form-checkboxes,
.form-radios {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
}

.checkbox-label,
.radio-label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 15px;
  user-select: none;
}

.form-checkbox,
.form-radio {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

/* Уведомления */
.notifications-demo {
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.notification {
  padding: 15px;
  border-radius: 8px;
  display: flex;
  align-items: flex-start;
  gap: 15px;
  font-size: 14px;
}

.notification-icon {
  font-size: 18px;
  flex-shrink: 0;
  margin-top: 2px;
}

.notification-content {
  flex: 1;
}

.notification-content strong {
  display: block;
  margin-bottom: 5px;
  font-size: 15px;
}

.notification-content p {
  margin: 0;
  line-height: 1.5;
  opacity: 0.9;
}

/* Навигация */
.nav-demo {
  border-radius: 8px;
  overflow: hidden;
}

.demo-nav {
  display: flex;
  padding: 0 20px;
}

.nav-link {
  padding: 15px 20px;
  text-decoration: none;
  font-weight: 500;
  font-size: 15px;
  transition: all 0.3s ease;
  position: relative;
  border-bottom: 3px solid transparent;
}

.nav-link:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

.preview-content.dark-mode .nav-link:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.nav-link.active {
  border-bottom-color: #6c63ff;
  font-weight: 600;
}

/* Футер */
.preview-footer {
  padding: 20px 25px;
  background: rgba(108, 99, 255, 0.1);
  border-top: 1px solid rgba(108, 99, 255, 0.2);
}

.footer-note {
  margin: 0;
  text-align: center;
  font-size: 14px;
  opacity: 0.8;
}

/* Адаптивность */
@media (max-width: 768px) {
  .preview-header {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }
  
  .buttons-demo {
    flex-direction: column;
    align-items: stretch;
  }
  
  .demo-btn {
    width: 100%;
  }
  
  .typography-demo h1 {
    font-size: 2rem;
  }
  
  .typography-demo h2 {
    font-size: 1.5rem;
  }
  
  .demo-nav {
    flex-direction: column;
  }
  
  .nav-link {
    border-bottom: none;
    border-right: 3px solid transparent;
  }
  
  .nav-link.active {
    border-right-color: #6c63ff;
    border-bottom: none;
  }
}
</style>
