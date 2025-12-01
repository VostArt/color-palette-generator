<template>
  <div class="generator-page">
    <div class="page-header">
      <h1>🎲 Генератор цветовых палитр</h1>
      <p class="page-subtitle">Создавайте и настраивайте идеальные цветовые схемы одним кликом</p>
    </div>
    
    <div class="generator-container">
      <!-- Левая панель: Управление -->
      <div class="control-panel">
        <ColorPicker 
          v-model="baseColor"
          @generate="generatePalette"
        />
        
        <div class="generation-controls">
          <div class="control-group">
            <label>🎨 Тип палитры:</label>
            <select v-model="paletteType" class="control-select">
              <option value="harmonious">Гармоничная</option>
              <option value="analogous">Аналогичная</option>
              <option value="monochromatic">Монохромная</option>
              <option value="complementary">Комплементарная</option>
              <option value="triadic">Триада</option>
            </select>
          </div>
          
          <div class="control-group">
            <label>🔢 Количество цветов:</label>
            <div class="color-count-controls">
              <button 
                v-for="count in [3, 5, 7]"
                :key="count"
                @click="colorCount = count"
                :class="{ active: colorCount === count }"
                class="count-btn"
              >
                {{ count }}
              </button>
            </div>
          </div>
          
          <div class="control-group">
            <label>😊 Настроение:</label>
            <div class="mood-controls">
              <button 
                v-for="mood in moods"
                :key="mood.value"
                @click="selectedMood = mood.value"
                :class="{ active: selectedMood === mood.value }"
                class="mood-btn"
                :title="mood.label"
              >
                {{ mood.emoji }}
              </button>
            </div>
          </div>
          
          <div class="control-group">
            <label>📝 Формат отображения:</label>
            <div class="format-controls">
              <button 
                @click="colorFormat = 'hex'"
                :class="{ active: colorFormat === 'hex' }"
                class="format-btn"
              >
                HEX
              </button>
              <button 
                @click="colorFormat = 'rgb'"
                :class="{ active: colorFormat === 'rgb' }"
                class="format-btn"
              >
                RGB
              </button>
            </div>
          </div>
        </div>
        
        <div class="action-buttons">
          <button @click="generateRandomPalette" class="action-btn random">
            🎲 Случайная палитра
          </button>
          <button @click="savePalette" class="action-btn save" :disabled="!paletteName.trim()">
            💾 Сохранить палитру
          </button>
          <button @click="clearLocks" class="action-btn clear">
            🔄 Сбросить блокировки
          </button>
        </div>
        
        <div class="palette-name-input">
          <input 
            v-model="paletteName"
            placeholder="Введите название палитры..."
            class="name-input"
          />
        </div>
        
        <div class="info-box">
          <h4>💡 Советы:</h4>
          <ul>
            <li>Кликните по цвету, чтобы скопировать его значение</li>
            <li>Заблокируйте понравившиеся цвета перед генерацией новой палитры</li>
            <li>Используйте разные типы палитр для различных задач</li>
          </ul>
        </div>
      </div>
      
      <!-- Центральная панель: Цвета -->
      <div class="color-panel">
        <div class="palette-header">
          <div class="palette-info">
            <h2>{{ paletteName || 'Моя палитра' }}</h2>
            <div class="palette-stats">
              <span class="stat">
                <span class="stat-label">Цветов:</span>
                <span class="stat-value">{{ colors.length }}</span>
              </span>
              <span class="stat">
                <span class="stat-label">Заблокировано:</span>
                <span class="stat-value">{{ lockedColors.length }}</span>
              </span>
            </div>
          </div>
          <div class="palette-actions">
            <button @click="regeneratePalette" class="regenerate-btn">
              🔄 Перегенерировать
            </button>
          </div>
        </div>
        
        <div class="colors-grid">
          <div v-if="colors.length === 0" class="empty-palette">
            <div class="empty-icon">🎨</div>
            <h3>Палитра пуста</h3>
            <p>Нажмите "Сгенерировать палитру", чтобы создать первую палитру</p>
          </div>
          
          <ColorCard 
            v-for="(color, index) in colors"
            :key="index"
            :color="color"
            :is-locked="isColorLocked(color)"
            :format="colorFormat"
            :name="`Цвет ${index + 1}`"
            @lock="lockColor"
            @unlock="unlockColor"
          />
        </div>
        
        <div class="locked-colors-section" v-if="lockedColors.length > 0">
          <h3>🔒 Заблокированные цвета:</h3>
          <div class="locked-colors-list">
            <div 
              v-for="color in lockedColors"
              :key="color"
              class="locked-color-item"
              :style="{ backgroundColor: color }"
              @click="unlockColor(color)"
              :title="`Разблокировать ${color}`"
            >
              <span class="locked-color-hex">{{ color.toUpperCase() }}</span>
              <span class="unlock-hint">×</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Цветовой круг -->
    <ColorWheel :colors="colors" v-if="colors.length > 0" />
    
    <!-- Превью палитры -->
    <PalettePreview :colors="colors" />
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import ColorPicker from '../components/ColorPicker.vue';
import ColorCard from '../components/ColorCard.vue';
import PalettePreview from '../components/PalettePreview.vue';
import ColorWheel from '../components/ColorWheel.vue';
import { paletteGenerator } from '../utils/paletteGenerator';

export default {
  name: 'GeneratorPage',
  components: {
    ColorPicker,
    ColorCard,
    PalettePreview,
    ColorWheel
  },
  
  setup() {
    const baseColor = ref('#6c63ff');
    const paletteType = ref('harmonious');
    const colorCount = ref(5);
    const selectedMood = ref('calm');
    const colorFormat = ref('hex');
    const colors = ref([]);
    const lockedColors = ref([]);
    const paletteName = ref('Моя первая палитра');
    
    const moods = [
      { value: 'calm', label: 'Спокойные', emoji: '😌' },
      { value: 'energetic', label: 'Энергичные', emoji: '⚡' },
      { value: 'professional', label: 'Профессиональные', emoji: '💼' },
      { value: 'nature', label: 'Природные', emoji: '🌿' },
      { value: 'random', label: 'Случайные', emoji: '🎲' }
    ];

    const showNotification = (message, type = 'info') => {
      const notification = document.createElement('div');
      notification.className = `notification notification-${type}`;
      notification.textContent = message;
      notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 12px 24px;
        border-radius: 8px;
        background: ${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        z-index: 10000;
        animation: slideIn 0.3s ease;
      `;
      
      document.body.appendChild(notification);
      
      setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
          document.body.removeChild(notification);
        }, 300);
      }, 3000);
    };

    const isColorLocked = (color) => {
      return lockedColors.value.includes(color);
    };

    const lockColor = (color) => {
      if (!lockedColors.value.includes(color)) {
        lockedColors.value.push(color);
        saveToLocalStorage();
        showNotification(`Цвет ${color} заблокирован`, 'success');
      }
    };

    const unlockColor = (color) => {
      const index = lockedColors.value.indexOf(color);
      if (index > -1) {
        lockedColors.value.splice(index, 1);
        saveToLocalStorage();
        showNotification(`Цвет ${color} разблокирован`, 'info');
      }
    };

    const generatePalette = () => {
      let newColors = [];
      const locked = [...lockedColors.value];
      
      const colorsToGenerate = Math.max(0, colorCount.value - locked.length);
      
      switch(paletteType.value) {
        case 'analogous':
          newColors = paletteGenerator.generateAnalogousPalette(baseColor.value, colorsToGenerate);
          break;
        case 'monochromatic':
          newColors = paletteGenerator.generateMonochromaticPalette(baseColor.value, colorsToGenerate);
          break;
        case 'complementary':
          newColors = paletteGenerator.generateComplementaryPalette(baseColor.value);
          break;
        case 'triadic':
          newColors = paletteGenerator.generateTriadicPalette(baseColor.value);
          break;
        case 'harmonious':
        default:
          if (selectedMood.value === 'random') {
            newColors = paletteGenerator.generateHarmoniousPalette(baseColor.value, colorsToGenerate);
          } else {
            newColors = paletteGenerator.generateMoodPalette(selectedMood.value, colorsToGenerate);
          }
      }
      
      colors.value = [...locked, ...newColors.slice(0, colorsToGenerate)];
      saveToLocalStorage();
      showNotification('🎨 Палитра сгенерирована!', 'success');
    };

    const generateRandomPalette = () => {
      baseColor.value = paletteGenerator.generateRandomHex();
      paletteType.value = ['harmonious', 'analogous', 'monochromatic', 'complementary', 'triadic'][
        Math.floor(Math.random() * 5)
      ];
      selectedMood.value = ['calm', 'energetic', 'professional', 'nature', 'random'][
        Math.floor(Math.random() * 5)
      ];
      generatePalette();
    };

    const regeneratePalette = () => {
      generatePalette();
    };

    const savePalette = () => {
      if (!paletteName.value.trim()) {
        showNotification('Введите название палитры', 'error');
        return;
      }
      
      if (colors.value.length === 0) {
        showNotification('Палитра пуста', 'error');
        return;
      }
      
      const savedPalettes = JSON.parse(localStorage.getItem('savedPalettes') || '[]');
      const palette = {
        id: Date.now(),
        name: paletteName.value,
        colors: colors.value,
        locked: lockedColors.value,
        baseColor: baseColor.value,
        type: paletteType.value,
        mood: selectedMood.value,
        createdAt: new Date().toISOString(),
        tags: []
      };
      
      savedPalettes.push(palette);
      localStorage.setItem('savedPalettes', JSON.stringify(savedPalettes));
      showNotification(`✅ Палитра "${paletteName.value}" сохранена`, 'success');
    };

    const clearLocks = () => {
      lockedColors.value = [];
      saveToLocalStorage();
      showNotification('🔓 Все блокировки сняты', 'info');
    };

    const saveToLocalStorage = () => {
      localStorage.setItem('currentPalette', JSON.stringify({
        colors: colors.value,
        locked: lockedColors.value,
        baseColor: baseColor.value,
        type: paletteType.value,
        mood: selectedMood.value,
        name: paletteName.value
      }));
    };

    const loadFromLocalStorage = () => {
      const saved = JSON.parse(localStorage.getItem('currentPalette'));
      if (saved) {
        colors.value = saved.colors || [];
        lockedColors.value = saved.locked || [];
        baseColor.value = saved.baseColor || '#6c63ff';
        paletteType.value = saved.type || 'harmonious';
        selectedMood.value = saved.mood || 'calm';
        paletteName.value = saved.name || 'Моя первая палитра';
      } else {
        generatePalette();
      }
    };

    onMounted(() => {
      loadFromLocalStorage();
      
      const style = document.createElement('style');
      style.textContent = `
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideOut {
          from {
            opacity: 1;
            transform: translateX(0);
          }
          to {
            opacity: 0;
            transform: translateX(100%);
          }
        }
      `;
      document.head.appendChild(style);
    });

    return {
      baseColor,
      paletteType,
      colorCount,
      selectedMood,
      colorFormat,
      colors,
      lockedColors,
      paletteName,
      moods,
      isColorLocked,
      lockColor,
      unlockColor,
      generatePalette,
      generateRandomPalette,
      regeneratePalette,
      savePalette,
      clearLocks
    };
  }
};
</script>

<style scoped>
.generator-page {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 1px solid #2a2a3e;
}

.page-header h1 {
  font-size: 2.8rem;
  margin-bottom: 15px;
  background: linear-gradient(135deg, #6c63ff, #ff6584);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-subtitle {
  color: #b0b0c0;
  font-size: 1.2rem;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.generator-container {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 30px;
  margin-bottom: 40px;
}

@media (max-width: 1100px) {
  .generator-container {
    grid-template-columns: 1fr;
  }
}

.control-panel {
  background: #1a1a2e;
  border-radius: 20px;
  padding: 25px;
  border: 1px solid #2a2a3e;
  height: fit-content;
  position: sticky;
  top: 20px;
}

.generation-controls {
  display: flex;
  flex-direction: column;
  gap: 25px;
  margin: 25px 0;
}

.control-group label {
  display: block;
  margin-bottom: 12px;
  font-weight: 500;
  color: #ffffff;
  font-size: 1.05rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.control-select {
  width: 100%;
  padding: 14px 16px;
  background: #2a2a3e;
  border: 1px solid #3a3a4e;
  border-radius: 10px;
  color: #ffffff;
  font-size: 15px;
  transition: all 0.3s;
}

.control-select:focus {
  outline: none;
  border-color: #6c63ff;
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.2);
}

.color-count-controls,
.mood-controls,
.format-controls {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.count-btn,
.mood-btn,
.format-btn {
  padding: 12px 18px;
  background: #2a2a3e;
  border: 1px solid #3a3a4e;
  border-radius: 8px;
  color: #b0b0c0;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 15px;
  font-weight: 500;
}

.mood-btn {
  font-size: 1.4rem;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.count-btn:hover,
.mood-btn:hover,
.format-btn:hover {
  background: #3a3a4e;
  border-color: #6c63ff;
  color: #ffffff;
}

.count-btn.active,
.mood-btn.active,
.format-btn.active {
  background: #6c63ff;
  border-color: #6c63ff;
  color: white;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 25px 0;
}

.action-btn {
  padding: 16px;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.action-btn.random {
  background: linear-gradient(135deg, #ff6584, #ff9a9e);
  color: white;
}

.action-btn.save {
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  color: white;
}

.action-btn.clear {
  background: #2a2a3e;
  color: #b0b0c0;
  border: 1px solid #3a3a4e;
}

.action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.palette-name-input {
  margin: 25px 0;
}

.name-input {
  width: 100%;
  padding: 16px;
  background: #2a2a3e;
  border: 1px solid #3a3a4e;
  border-radius: 10px;
  color: #ffffff;
  font-size: 16px;
  transition: all 0.3s;
}

.name-input:focus {
  outline: none;
  border-color: #6c63ff;
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.2);
}

.name-input::placeholder {
  color: #6c6c80;
}

.info-box {
  background: rgba(108, 99, 255, 0.1);
  border: 1px solid rgba(108, 99, 255, 0.2);
  border-radius: 12px;
  padding: 20px;
  margin-top: 20px;
}

.info-box h4 {
  margin: 0 0 15px 0;
  color: #6c63ff;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-box ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-box li {
  color: #b0b0c0;
  margin-bottom: 8px;
  padding-left: 20px;
  position: relative;
  line-height: 1.5;
}

.info-box li:before {
  content: "•";
  color: #6c63ff;
  position: absolute;
  left: 0;
}

.color-panel {
  background: #1a1a2e;
  border-radius: 20px;
  padding: 25px;
  border: 1px solid #2a2a3e;
}

.palette-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #2a2a3e;
  flex-wrap: wrap;
  gap: 20px;
}

.palette-info h2 {
  margin: 0 0 10px 0;
  color: #ffffff;
  font-size: 1.8rem;
}

.palette-stats {
  display: flex;
  gap: 20px;
}

.stat {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stat-label {
  color: #b0b0c0;
  font-size: 14px;
}

.stat-value {
  background: #2a2a3e;
  color: #6c63ff;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 600;
  font-size: 14px;
}

.regenerate-btn {
  padding: 12px 24px;
  background: #2a2a3e;
  border: 1px solid #3a3a4e;
  border-radius: 8px;
  color: #b0b0c0;
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}

.regenerate-btn:hover {
  background: #3a3a4e;
  border-color: #6c63ff;
  color: #ffffff;
}

.colors-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.empty-palette {
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px 20px;
  background: #2a2a3e;
  border-radius: 16px;
  border: 2px dashed #3a3a4e;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 20px;
  opacity: 0.5;
}

.empty-palette h3 {
  color: #ffffff;
  margin-bottom: 10px;
  font-size: 1.5rem;
}

.empty-palette p {
  color: #b0b0c0;
  max-width: 400px;
  margin: 0 auto;
  line-height: 1.6;
}

.locked-colors-section {
  padding-top: 25px;
  border-top: 1px solid #2a2a3e;
}

.locked-colors-section h3 {
  margin: 0 0 20px 0;
  color: #ffffff;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 10px;
}

.locked-colors-list {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.locked-color-item {
  width: 120px;
  height: 60px;
  border-radius: 10px;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.locked-color-item:hover {
  transform: translateY(-3px);
  border-color: #ff6584;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

.locked-color-hex {
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 4px;
  color: white;
  backdrop-filter: blur(10px);
}

.unlock-hint {
  position: absolute;
  top: 5px;
  right: 5px;
  background: rgba(0, 0, 0, 0.8);
  color: #ff6584;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
  opacity: 0;
  transition: opacity 0.3s;
}

.locked-color-item:hover .unlock-hint {
  opacity: 1;
}

@media (max-width: 768px) {
  .palette-header {
    flex-direction: column;
    align-items: stretch;
  }
  
  .palette-stats {
    justify-content: center;
  }
  
  .regenerate-btn {
    width: 100%;
    justify-content: center;
  }
  
  .colors-grid {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  }
  
  .locked-color-item {
    width: 100px;
  }
}
</style>
