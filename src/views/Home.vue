<template>
  <div class="home-view">
    <ColorPalette />
    
    <div class="features-section">
      <h2><span class="neon-accent">🔥</span> Практика 27 - Базовый функционал</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">🎲</div>
          <h3>Случайная генерация</h3>
          <p>5 гармоничных неоновых цветов на основе HSL модели</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">📋</div>
          <h3>Копирование HEX/RGB</h3>
          <p>Клик по карточке копирует цвет в буфер обмена</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">📌</div>
          <h3>Закрепление цветов</h3>
          <p>Закрепленные цвета сохраняются при новой генерации</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">💾</div>
          <h3>LocalStorage</h3>
          <p>Автоматическое сохранение палитр в браузере</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">🎯</div>
          <h3>Настройки</h3>
          <p>Выбор количества цветов: 3, 5, 7 и формата: HEX/RGB</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">👁️</div>
          <h3>Превью интерфейса</h3>
          <p>Тестирование палитры в реальных UI-компонентах</p>
        </div>
      </div>
    </div>
    
    <div class="navigation-section">
      <h2><span class="neon-accent">⚡</span> Практика 28 - Продвинутые возможности</h2>
      <div class="navigation-cards">
        <router-link to="/advanced" class="nav-card">
          <span class="nav-icon">🎨</span>
          <div class="nav-content">
            <h3>Продвинутая генерация</h3>
            <p>Типы палитр, выбор базового цвета, настроение</p>
          </div>
        </router-link>
        
        <router-link to="/accessibility" class="nav-card">
          <span class="nav-icon">🔍</span>
          <div class="nav-content">
            <h3>Проверка доступности</h3>
            <p>WCAG контрастность, цветовой круг, акцентные цвета</p>
          </div>
        </router-link>
        
        <router-link to="/library" class="nav-card">
          <span class="nav-icon">📚</span>
          <div class="nav-content">
            <h3>Библиотека палитр</h3>
            <p>Сохранение, поиск, редактирование, коллекции</p>
          </div>
        </router-link>
        
        <router-link to="/export" class="nav-card">
          <span class="nav-icon">📤</span>
          <div class="nav-content">
            <h3>Экспорт палитр</h3>
            <p>CSS, SCSS, Tailwind, JSON, Android, iOS</p>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import ColorPalette from '../components/ColorPalette.vue'
</script>

<style scoped>
.home-view {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
}

.features-section, .navigation-section {
  margin-top: 60px;
  padding: 40px;
  background: rgba(17, 17, 17, 0.9);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

h2 {
  color: var(--text-primary);
  margin-bottom: 40px;
  font-size: 2.2rem;
  font-weight: 800;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 15px;
}

.neon-accent {
  background: linear-gradient(45deg, var(--neon-red), var(--neon-pink));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 30px;
}

.feature-card {
  background: rgba(10, 10, 10, 0.9);
  border-radius: 15px;
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  text-align: center;
}

.feature-card:hover {
  transform: translateY(-5px);
  border-color: rgba(255, 0, 85, 0.3);
}

.feature-icon {
  font-size: 3.5rem;
  margin-bottom: 20px;
  display: block;
}

.feature-card h3 {
  color: var(--text-primary);
  margin-bottom: 15px;
  font-size: 1.4rem;
  font-weight: 700;
}

.feature-card p {
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
  font-size: 1rem;
}

.navigation-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 25px;
}

.nav-card {
  display: flex;
  align-items: center;
  gap: 20px;
  text-decoration: none;
  padding: 25px;
  background: rgba(10, 10, 10, 0.9);
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
  transition: all 0.3s ease;
}

.nav-card:hover {
  transform: translateY(-5px);
  background: rgba(10, 10, 10, 0.95);
  border-color: rgba(255, 0, 85, 0.3);
}

.nav-icon {
  font-size: 2.5rem;
  min-width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-content {
  flex: 1;
}

.nav-card h3 {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.nav-card p {
  color: var(--text-secondary);
  line-height: 1.5;
  margin: 0;
  font-size: 0.95rem;
}

@media (max-width: 1024px) {
  .home-view {
    padding: 15px;
  }
  
  .features-section, .navigation-section {
    padding: 30px 25px;
    margin-top: 40px;
  }
  
  h2 {
    font-size: 1.8rem;
  }
  
  .features-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
}

@media (max-width: 768px) {
  .features-section, .navigation-section {
    padding: 25px 20px;
  }
  
  h2 {
    font-size: 1.6rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .features-grid, .navigation-cards {
    grid-template-columns: 1fr;
  }
  
  .nav-card {
    flex-direction: column;
    text-align: center;
    gap: 15px;
    padding: 25px 20px;
  }
  
  .nav-icon {
    margin-bottom: 10px;
  }
}
</style>
