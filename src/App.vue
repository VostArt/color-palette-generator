<template>
  <div id="app">
    <header class="app-header">
      <div class="header-container">
        <router-link to="/" class="logo">
          <span class="logo-icon">🎨</span>
          <span class="logo-text">NEON PALETTE GEN</span>
        </router-link>
        
        <nav class="main-nav">
          <router-link to="/" class="nav-link" exact-active-class="active">
            Главная
          </router-link>
          <router-link to="/advanced" class="nav-link" active-class="active">
            Генерация
          </router-link>
          <router-link to="/accessibility" class="nav-link" active-class="active">
            Доступность
          </router-link>
          <router-link to="/library" class="nav-link" active-class="active">
            Библиотека
          </router-link>
          <router-link to="/export" class="nav-link" active-class="active">
            Экспорт
          </router-link>
        </nav>
        
        <div class="theme-switch">
          <span class="theme-label">NEON MODE</span>
          <div class="neon-indicator"></div>
        </div>
      </div>
    </header>

    <main class="app-main">
      <router-view v-slot="{ Component }">
        <transition name="slide-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="app-footer">
      <div class="footer-content">
        <div class="footer-section">
          <h4><span class="neon-text">🔥</span> Практика 27</h4>
          <p>Базовый функционал генератора цветовых палитр</p>
        </div>
        <div class="footer-section">
          <h4><span class="neon-text">⚡</span> Практика 28</h4>
          <p>Продвинутые инструменты для дизайнеров</p>
        </div>
        <div class="footer-section">
          <h4><span class="neon-text">🎯</span> Контрольная №5</h4>
          <p>Vue 3 + Vite + Vue Router</p>
        </div>
      </div>
      <!-- Убрали footer-glow -->
    </footer>
  </div>
</template>

<script setup>
</script>

<style>
:root {
  --neon-red: #ff0055;
  --neon-pink: #ff00aa;
  --neon-cyan: #00ffff;
  --neon-green: #00ffaa;
  --neon-blue: #5500ff;
  --dark-bg: #0a0a0a;
  --card-bg: #111111;
  --border-color: #222222;
  --text-primary: #ffffff;
  --text-secondary: #aaaaaa;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', 'Roboto', 'Arial', sans-serif;
  background-color: var(--dark-bg);
  color: var(--text-primary);
  min-height: 100vh;
  overflow-x: hidden;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Шапка */
.app-header {
  background-color: rgba(10, 10, 10, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-color);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 15px;
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 800;
  font-size: 1.5rem;
  letter-spacing: 1px;
  padding: 10px 20px;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.logo:hover {
  background: rgba(255, 0, 85, 0.1);
}

.logo-icon {
  font-size: 2rem;
}

.logo-text {
  background: linear-gradient(45deg, var(--neon-red), var(--neon-pink));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.main-nav {
  display: flex;
  gap: 5px;
  background: rgba(17, 17, 17, 0.8);
  padding: 8px;
  border-radius: 15px;
  border: 1px solid var(--border-color);
}

.nav-link {
  padding: 12px 24px;
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 600;
  border-radius: 10px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: var(--text-primary);
  background: rgba(255, 0, 85, 0.1);
}

.nav-link.active {
  color: var(--text-primary);
  background: linear-gradient(45deg, rgba(255, 0, 85, 0.2), rgba(85, 0, 255, 0.2));
  border: 1px solid rgba(255, 0, 85, 0.3);
}

.theme-switch {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  background: rgba(17, 17, 17, 0.8);
  border-radius: 12px;
  border: 1px solid rgba(255, 0, 85, 0.3);
}

.theme-label {
  color: var(--neon-red);
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 1px;
}

.neon-indicator {
  width: 40px;
  height: 20px;
  background: linear-gradient(45deg, var(--neon-red), var(--neon-pink));
  border-radius: 10px;
}

/* Основное содержимое */
.app-main {
  flex: 1;
  padding: 30px 24px;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

/* Анимации переходов */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.4s ease;
}

.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* Подвал */
.app-footer {
  background: var(--card-bg);
  border-top: 1px solid var(--border-color);
  padding: 50px 24px 30px;
  margin-top: 80px;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 40px;
}

.footer-section h4 {
  color: var(--text-primary);
  margin-bottom: 20px;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  gap: 10px;
}

.neon-text {
  filter: drop-shadow(0 0 5px currentColor);
}

.footer-section p {
  color: var(--text-secondary);
  line-height: 1.6;
  font-size: 0.95rem;
}

/* Адаптивность */
@media (max-width: 1024px) {
  .header-container {
    padding: 0 16px;
    height: 70px;
  }
  
  .logo-text {
    font-size: 1.3rem;
  }
  
  .main-nav {
    gap: 3px;
  }
  
  .nav-link {
    padding: 10px 16px;
    font-size: 0.9rem;
  }
  
  .theme-switch {
    padding: 8px 15px;
  }
}

@media (max-width: 768px) {
  .header-container {
    flex-direction: column;
    height: auto;
    padding: 15px;
    gap: 15px;
  }
  
  .main-nav {
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .nav-link {
    padding: 8px 12px;
    font-size: 0.85rem;
  }
  
  .theme-switch {
    margin-top: 10px;
  }
  
  .footer-content {
    grid-template-columns: 1fr;
    gap: 30px;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .logo {
    padding: 8px 15px;
  }
  
  .logo-text {
    font-size: 1.1rem;
  }
  
  .main-nav {
    padding: 5px;
  }
  
  .nav-link {
    padding: 6px 10px;
    font-size: 0.8rem;
  }
}
</style>
