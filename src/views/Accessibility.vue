<template>
  <div class="accessibility-view">
    <div class="page-header">
      <h1><span class="neon-icon">🔍</span> ПРОВЕРКА ДОСТУПНОСТИ</h1>
      <p class="subtitle">Анализ контрастности по стандартам WCAG 2.1 и рекомендации по улучшению</p>
    </div>
    
    <div class="content-grid">
      <div class="main-section">
        <ContrastChecker :colors="testColors" />
        
        <div class="info-card">
          <h3><span class="icon">📊</span> Уровни доступности WCAG</h3>
          <div class="levels-grid">
            <div class="level-item">
              <div class="level-badge level-aaa">AAA</div>
              <div class="level-info">
                <h4>Отлично</h4>
                <p>Контрастность ≥ 7:1 для обычного текста</p>
                <p>Рекомендуется для важного контента</p>
              </div>
            </div>
            <div class="level-item">
              <div class="level-badge level-aa">AA</div>
              <div class="level-info">
                <h4>Хорошо</h4>
                <p>Контрастность ≥ 4.5:1 для обычного текста</p>
                <p>Минимальное требование для доступности</p>
              </div>
            </div>
            <div class="level-item">
              <div class="level-badge level-fail">Недостаточно</div>
              <div class="level-info">
                <h4>Требует улучшения</h4>
                <p>Контрастность менее 4.5:1</p>
                <p>Текст может быть трудночитаемым</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="sidebar">
        <div class="info-card">
          <h3><span class="icon">💡</span> Рекомендации</h3>
          <ul class="recommendations">
            <li>Используйте темный текст на светлом фоне для лучшей читаемости</li>
            <li>Для неоновых цветов увеличивайте контрастность</li>
            <li>Тестируйте палитры на реальных устройствах</li>
            <li>Учитывайте особенности восприятия цвета</li>
          </ul>
        </div>
        
        <div class="info-card">
          <h3><span class="icon">🎨</span> Цветовой круг</h3>
          <div class="color-wheel-info">
            <p>Используйте комплементарные цвета для максимального контраста</p>
            <p>Аналогичные цвета создают гармоничные сочетания</p>
            <p>Триады обеспечивают сбалансированные палитры</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="back-section">
      <router-link to="/" class="back-button">
        ← Назад к генератору
      </router-link>
    </div>
  </div>
</template>

<script setup>
import ContrastChecker from '../components/ContrastChecker.vue'

const testColors = [
  { id: 1, hex: '#FF0055', rgb: 'rgb(255, 0, 85)', pinned: false },
  { id: 2, hex: '#FFFFFF', rgb: 'rgb(255, 255, 255)', pinned: false },
  { id: 3, hex: '#00FFAA', rgb: 'rgb(0, 255, 170)', pinned: false },
  { id: 4, hex: '#000000', rgb: 'rgb(0, 0, 0)', pinned: false }
]
</script>

<style scoped>
.accessibility-view {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
}

.page-header {
  text-align: center;
  margin-bottom: 50px;
  padding: 40px 20px;
  background: rgba(17, 17, 17, 0.8);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.page-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 30%, rgba(0, 255, 170, 0.2), transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(85, 0, 255, 0.1), transparent 50%);
  pointer-events: none;
}

h1 {
  color: var(--text-primary);
  margin-bottom: 15px;
  font-size: 2.8rem;
  font-weight: 800;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.neon-icon {
  filter: drop-shadow(0 0 15px currentColor);
}

.subtitle {
  color: var(--text-secondary);
  font-size: 1.3rem;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 40px;
}

.main-section {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.info-card {
  background: rgba(17, 17, 17, 0.8);
  border-radius: 20px;
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.info-card h3 {
  color: var(--text-primary);
  margin-bottom: 25px;
  font-size: 1.5rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 15px;
}

.icon {
  font-size: 1.6rem;
  filter: drop-shadow(0 0 5px currentColor);
}

.levels-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.level-item {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.level-badge {
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 800;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  min-width: 100px;
  text-align: center;
  flex-shrink: 0;
}

.level-aaa {
  background: linear-gradient(45deg, #00cc88, #00aa66);
  color: white;
}

.level-aa {
  background: linear-gradient(45deg, #ffaa00, #ff8800);
  color: white;
}

.level-fail {
  background: linear-gradient(45deg, #ff3300, #ff0055);
  color: white;
}

.level-info h4 {
  color: var(--text-primary);
  margin-bottom: 5px;
  font-size: 1.1rem;
  font-weight: 600;
}

.level-info p {
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 3px;
  font-size: 0.9rem;
}

.level-info p:last-child {
  margin-bottom: 0;
}

.recommendations {
  list-style: none;
  padding: 0;
  margin: 0;
}

.recommendations li {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 15px;
  padding-left: 25px;
  position: relative;
  font-size: 1rem;
}

.recommendations li:before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--neon-green);
  font-weight: bold;
}

.recommendations li:last-child {
  margin-bottom: 0;
}

.color-wheel-info p {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 15px;
  font-size: 1rem;
}

.color-wheel-info p:last-child {
  margin-bottom: 0;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.back-section {
  margin-top: 50px;
  text-align: center;
}

.back-button {
  display: inline-block;
  padding: 15px 35px;
  background: linear-gradient(45deg, var(--neon-green), #00cc88);
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
}

.back-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(0, 255, 170, 0.4);
}

@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
  
  .sidebar {
    grid-row: 2;
  }
}

@media (max-width: 768px) {
  .accessibility-view {
    padding: 15px;
  }
  
  .page-header {
    padding: 30px 15px;
    margin-bottom: 30px;
  }
  
  h1 {
    font-size: 2rem;
    flex-direction: column;
    gap: 10px;
  }
  
  .subtitle {
    font-size: 1.1rem;
  }
  
  .level-item {
    flex-direction: column;
    gap: 10px;
  }
  
  .level-badge {
    min-width: auto;
    width: fit-content;
  }
}
</style>
