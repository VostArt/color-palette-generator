<template>
  <div class="library-view">
    <div class="page-header">
      <h1><span class="neon-icon">📚</span> БИБЛИОТЕКА ПАЛИТР</h1>
      <p class="subtitle">Сохраняйте, организуйте и управляйте вашими цветовыми палитрами</p>
    </div>
    
    <div class="library-content">
      <div class="actions-bar">
        <div class="search-box">
          <input type="text" placeholder="Поиск по названию или цветам..." class="search-input">
          <button class="search-button">🔍</button>
        </div>
        <button class="new-palette-button">
          <span class="button-icon">➕</span>
          Новая палитра
        </button>
      </div>
      
      <div v-if="savedPalettes.length === 0" class="empty-library">
        <div class="empty-icon">📚</div>
        <h2>Библиотека пуста</h2>
        <p>Сохраняйте палитры из генератора, чтобы они появились здесь</p>
        <router-link to="/" class="empty-button">
          🎨 Перейти к генератору
        </router-link>
      </div>
      
      <div v-else class="palettes-grid">
        <div class="palette-card" v-for="palette in savedPalettes" :key="palette.id">
          <div class="palette-header">
            <h3>{{ palette.name }}</h3>
            <div class="palette-actions">
              <button class="action-button" title="Редактировать">✏️</button>
              <button class="action-button" title="Экспортировать">📤</button>
              <button class="action-button" title="Удалить">🗑️</button>
            </div>
          </div>
          
          <div class="palette-colors">
            <div 
              v-for="color in palette.colors" 
              :key="color.id"
              class="library-color"
              :style="{ backgroundColor: color.hex }"
              :title="color.hex"
            ></div>
          </div>
          
          <div class="palette-info">
            <div class="info-item">
              <span class="info-label">Цветов:</span>
              <span class="info-value">{{ palette.colors.length }}</span>
            </div>
            <div class="info-item">
              <span class="info-label">Создано:</span>
              <span class="info-value">{{ palette.createdAt }}</span>
            </div>
            <div class="palette-tags">
              <span class="tag" v-for="tag in palette.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
          
          <div class="palette-footer">
            <button class="use-palette-button" @click="usePalette(palette)">
              🎨 Использовать
            </button>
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
import { ref } from 'vue'

// Тестовые данные для демонстрации
const savedPalettes = ref([
  {
    id: 1,
    name: 'Киберпанк',
    colors: [
      { id: 1, hex: '#FF0055' },
      { id: 2, hex: '#00FFAA' },
      { id: 3, hex: '#5500FF' },
      { id: 4, hex: '#FFAA00' },
      { id: 5, hex: '#000000' }
    ],
    createdAt: '01.12.2023',
    tags: ['неон', 'темная тема', 'киберпанк']
  },
  {
    id: 2,
    name: 'Минимализм',
    colors: [
      { id: 6, hex: '#FFFFFF' },
      { id: 7, hex: '#F0F0F0' },
      { id: 8, hex: '#222222' },
      { id: 9, hex: '#555555' }
    ],
    createdAt: '30.11.2023',
    tags: ['светлая тема', 'минимализм']
  },
  {
    id: 3,
    name: 'Ретро',
    colors: [
      { id: 10, hex: '#FF9900' },
      { id: 11, hex: '#FF5500' },
      { id: 12, hex: '#0088FF' },
      { id: 13, hex: '#00CC88' },
      { id: 14, hex: '#8844FF' }
    ],
    createdAt: '28.11.2023',
    tags: ['яркая', 'ретро']
  },
  {
    id: 4,
    name: 'Монохром',
    colors: [
      { id: 15, hex: '#FF0000' },
      { id: 16, hex: '#CC0000' },
      { id: 17, hex: '#990000' },
      { id: 18, hex: '#660000' },
      { id: 19, hex: '#330000' }
    ],
    createdAt: '25.11.2023',
    tags: ['монохром', 'красный']
  }
])

const usePalette = (palette) => {
  alert(`Палитра "${palette.name}" будет использована в генераторе!`)
  // Здесь будет логика загрузки палитры в генератор
}
</script>

<style scoped>
.library-view {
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

.library-content {
  background: rgba(17, 17, 17, 0.8);
  border-radius: 20px;
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  min-height: 500px;
}

.actions-bar {
  display: flex;
  gap: 20px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.search-box {
  flex: 1;
  display: flex;
  min-width: 300px;
}

.search-input {
  flex: 1;
  padding: 15px 20px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px 0 0 10px;
  color: var(--text-primary);
  font-size: 1rem;
}

.search-input:focus {
  outline: none;
  border-color: var(--neon-purple);
}

.search-button {
  padding: 0 25px;
  background: linear-gradient(45deg, var(--neon-purple), #805ad5);
  border: none;
  border-radius: 0 10px 10px 0;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.search-button:hover {
  background: linear-gradient(45deg, #805ad5, var(--neon-purple));
}

.new-palette-button {
  padding: 15px 30px;
  background: linear-gradient(45deg, var(--neon-purple), #805ad5);
  border: none;
  border-radius: 10px;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s ease;
}

.new-palette-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(128, 90, 213, 0.4);
}

.empty-library {
  text-align: center;
  padding: 80px 40px;
}

.empty-icon {
  font-size: 5rem;
  margin-bottom: 30px;
  display: block;
  opacity: 0.8;
}

.empty-library h2 {
  color: var(--text-primary);
  margin-bottom: 15px;
  font-size: 2rem;
}

.empty-library p {
  color: var(--text-secondary);
  font-size: 1.2rem;
  margin-bottom: 30px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
}

.empty-button {
  display: inline-block;
  padding: 15px 35px;
  background: linear-gradient(45deg, var(--neon-purple), #805ad5);
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
}

.empty-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 15px 30px rgba(128, 90, 213, 0.4);
}

.palettes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
}

.palette-card {
  background: rgba(10, 10, 10, 0.9);
  border-radius: 15px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.palette-card:hover {
  transform: translateY(-5px);
  border-color: rgba(128, 90, 213, 0.3);
  box-shadow: 0 20px 40px rgba(128, 90, 213, 0.2);
}

.palette-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 25px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.palette-header h3 {
  color: var(--text-primary);
  margin: 0;
  font-size: 1.4rem;
  font-weight: 700;
}

.palette-actions {
  display: flex;
  gap: 10px;
}

.action-button {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  color: var(--text-primary);
  font-size: 1.1rem;
}

.action-button:hover {
  background: rgba(128, 90, 213, 0.2);
  border-color: var(--neon-purple);
  transform: scale(1.1);
}

.palette-colors {
  display: flex;
  height: 80px;
}

.library-color {
  flex: 1;
  transition: all 0.3s ease;
}

.library-color:hover {
  transform: scale(1.05);
  z-index: 1;
}

.palette-info {
  padding: 20px 25px;
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.info-label {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.info-value {
  font-size: 1rem;
  color: var(--text-primary);
  font-weight: 600;
}

.palette-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  padding: 4px 10px;
  background: rgba(128, 90, 213, 0.2);
  color: var(--neon-purple);
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
}

.palette-footer {
  padding: 20px 25px;
}

.use-palette-button {
  width: 100%;
  padding: 12px;
  background: linear-gradient(45deg, var(--neon-purple), #805ad5);
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.use-palette-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(128, 90, 213, 0.4);
}

.back-section {
  margin-top: 50px;
  text-align: center;
}

.back-button {
  display: inline-block;
  padding: 15px 35px;
  background: linear-gradient(45deg, var(--neon-purple), #805ad5);
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
}

.back-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(128, 90, 213, 0.4);
}

@media (max-width: 768px) {
  .library-view {
    padding: 15px;
  }
  
  .page-header {
    padding: 30px 15px;
    margin-bottom: 30px;
  }
  
  h1 {
    font-size: 2rem;
  }
  
  .library-content {
    padding: 20px;
  }
  
  .actions-bar {
    flex-direction: column;
  }
  
  .search-box {
    min-width: 100%;
  }
  
  .palettes-grid {
    grid-template-columns: 1fr;
  }
}
</style>
