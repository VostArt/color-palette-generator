<template>
  <div class="advanced-view">
    <div class="page-header">
      <h1><span class="neon-icon">🎨</span> ПРОДВИНУТАЯ ГЕНЕРАЦИЯ</h1>
      <p class="subtitle">Создание палитр по типам: аналогичная, монохромная, триада, комплементарная</p>
    </div>
    
    <div class="content-grid">
      <div class="main-section">
        <ColorPicker @generate="handlePaletteGenerate" />
        
        <div v-if="generatedPalette.length > 0" class="palette-section">
          <h3>Сгенерированная палитра</h3>
          <div class="palette-display">
            <div 
              v-for="color in generatedPalette" 
              :key="color.id"
              class="palette-color"
              :style="{ backgroundColor: color.hex }"
              @click="copyColor(color.hex)"
            >
              <span class="color-hex">{{ color.hex }}</span>
              <span class="copy-hint">Кликните для копирования</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="sidebar">
        <div class="info-card">
          <h4><span class="icon">📚</span> О типах палитр</h4>
          <div class="info-content">
            <p><strong>Аналогичная:</strong> Цвета, соседствующие на цветовом круге (интервал 30°)</p>
            <p><strong>Монохромная:</strong> Различные оттенки одного цвета</p>
            <p><strong>Триада:</strong> Три равномерно распределенных цвета (интервал 120°)</p>
            <p><strong>Комплементарная:</strong> Противоположные цвета на цветовом круге (интервал 180°)</p>
          </div>
        </div>
        
        <div class="info-card">
          <h4><span class="icon">💡</span> Советы</h4>
          <div class="info-content">
            <p>• Используйте неоновые цвета для современных дизайнов</p>
            <p>• Сочетайте теплые и холодные цвета для баланса</p>
            <p>• Тестируйте палитру в превью перед использованием</p>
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
import ColorPicker from '../components/ColorPicker.vue'

const generatedPalette = ref([])

const handlePaletteGenerate = (colors) => {
  generatedPalette.value = colors
}

const copyColor = async (hex) => {
  try {
    await navigator.clipboard.writeText(hex)
    alert(`Цвет ${hex} скопирован в буфер!`)
  } catch (err) {
    console.error('Ошибка копирования:', err)
  }
}
</script>

<style scoped>
.advanced-view {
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
    radial-gradient(circle at 30% 30%, rgba(255, 0, 85, 0.2), transparent 50%),
    radial-gradient(circle at 70% 70%, rgba(0, 255, 170, 0.1), transparent 50%);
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

.palette-section {
  background: rgba(17, 17, 17, 0.8);
  border-radius: 20px;
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.palette-section h3 {
  color: var(--text-primary);
  margin-bottom: 25px;
  font-size: 1.5rem;
  font-weight: 700;
}

.palette-display {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
}

.palette-color {
  height: 120px;
  border-radius: 15px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(255, 255, 255, 0.1);
}

.palette-color:hover {
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
}

.color-hex {
  color: white;
  font-family: 'Courier New', monospace;
  font-weight: 700;
  font-size: 1.1rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  margin-bottom: 8px;
}

.copy-hint {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.85rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.palette-color:hover .copy-hint {
  opacity: 1;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.info-card {
  background: rgba(17, 17, 17, 0.8);
  border-radius: 15px;
  padding: 25px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.info-card h4 {
  color: var(--text-primary);
  margin-bottom: 20px;
  font-size: 1.2rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon {
  font-size: 1.4rem;
  filter: drop-shadow(0 0 5px currentColor);
}

.info-content p {
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 10px;
  font-size: 0.95rem;
}

.info-content p:last-child {
  margin-bottom: 0;
}

.back-section {
  margin-top: 50px;
  text-align: center;
}

.back-button {
  display: inline-block;
  padding: 15px 35px;
  background: linear-gradient(45deg, var(--neon-red), var(--neon-pink));
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
}

.back-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(255, 0, 85, 0.4);
}

@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
  
  .sidebar {
    grid-row: 1;
  }
}

@media (max-width: 768px) {
  .advanced-view {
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
  
  .palette-display {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  }
}
</style>
