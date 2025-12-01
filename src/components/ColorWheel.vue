<template>
  <div class="color-wheel-section">
    <h3>🎨 Цветовой круг</h3>
    <p class="section-subtitle">Визуальное представление гармонии цветов в вашей палитре</p>
    
    <div class="color-wheel-container">
      <div class="wheel-controls">
        <div class="control-group">
          <label>Тип гармонии:</label>
          <select v-model="harmonyType" class="harmony-select">
            <option value="analogous">Аналогичная</option>
            <option value="complementary">Комплементарная</option>
            <option value="triadic">Триада</option>
            <option value="tetradic">Тетрада</option>
            <option value="splitComplementary">Раздельно-комплементарная</option>
          </select>
        </div>
      </div>
      
      <div class="wheel-visualization">
        <!-- Цветовой круг -->
        <div class="color-wheel">
          <canvas ref="wheelCanvas" class="wheel-canvas"></canvas>
          
          <!-- Точки цветов палитры на круге -->
          <div 
            v-for="(color, index) in colorPoints"
            :key="index"
            class="color-point"
            :style="getPointStyle(color)"
            :title="`Цвет ${index + 1}: ${color.hex}`"
            @click="selectColorPoint(index)"
          >
            <span class="point-number">{{ index + 1 }}</span>
          </div>
        </div>
        
        <!-- Легенда -->
        <div class="wheel-legend">
          <h4>Цвета на круге:</h4>
          <div class="legend-items">
            <div 
              v-for="(color, index) in colors"
              :key="index"
              class="legend-item"
              :class="{ active: activePoint === index }"
              @click="selectColorPoint(index)"
            >
              <div class="legend-color" :style="{ backgroundColor: color }"></div>
              <div class="legend-info">
                <div class="legend-name">Цвет {{ index + 1 }}</div>
                <div class="legend-hex">{{ color.toUpperCase() }}</div>
              </div>
              <div class="legend-angle">{{ getColorAngle(color) }}°</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, watch, computed } from 'vue';

export default {
  name: 'ColorWheel',
  props: {
    colors: {
      type: Array,
      required: true,
      default: () => []
    }
  },
  
  setup(props) {
    const wheelCanvas = ref(null);
    const harmonyType = ref('analogous');
    const activePoint = ref(0);
    
    const harmonyTypes = [
      {
        id: 'analogous',
        name: 'Аналогичная',
        shortDesc: 'Цвета рядом на круге',
        description: 'Цвета, расположенные рядом на цветовом круге. Создают спокойные и гармоничные сочетания.',
        angles: [0, 30, 60]
      },
      {
        id: 'complementary',
        name: 'Комплементарная',
        shortDesc: 'Противоположные цвета',
        description: 'Цвета, расположенные напротив друг друга на цветовом круге. Создают высокий контраст и энергичные сочетания.',
        angles: [0, 180]
      },
      {
        id: 'triadic',
        name: 'Триада',
        shortDesc: 'Три равноудаленных цвета',
        description: 'Три цвета, равномерно распределенные по цветовому кругу. Создают сбалансированные и яркие сочетания.',
        angles: [0, 120, 240]
      },
      {
        id: 'tetradic',
        name: 'Тетрада',
        shortDesc: 'Четыре цвета (две комплементарные пары)',
        description: 'Четыре цвета, образующие два комплементарных набора. Создают богатые и разнообразные сочетания.',
        angles: [0, 90, 180, 270]
      },
      {
        id: 'splitComplementary',
        name: 'Раздельно-комплементарная',
        shortDesc: 'Основной цвет + два соседних к комплементарному',
        description: 'Основной цвет плюс два цвета, соседних с его комплементарным. Создает высокий контраст с меньшим напряжением.',
        angles: [0, 150, 210]
      }
    ];
    
    const activeHarmony = computed(() => {
      return harmonyTypes.find(h => h.id === harmonyType.value);
    });
    
    const colorPoints = computed(() => {
      return props.colors.map((color, index) => {
        const angle = getColorAngle(color);
        const radius = 120;
        const center = 150;
        
        return {
          hex: color,
          angle: angle,
          x: center + radius * Math.cos(angle * Math.PI / 180),
          y: center + radius * Math.sin(angle * Math.PI / 180),
          index: index
        };
      });
    });
    
    const getColorAngle = (hexColor) => {
      // Простая функция для получения угла цвета
      // В реальном приложении здесь была бы более сложная логика
      const hash = hexColor.slice(1);
      const num = parseInt(hash, 16);
      return num % 360;
    };
    
    const getPointStyle = (point) => ({
      left: `${point.x - 12}px`,
      top: `${point.y - 12}px`,
      backgroundColor: point.hex,
      borderColor: getTextColor(point.hex)
    });
    
    const getTextColor = (hexColor) => {
      // Простая проверка яркости
      const hex = hexColor.replace('#', '');
      const r = parseInt(hex.substr(0, 2), 16);
      const g = parseInt(hex.substr(2, 2), 16);
      const b = parseInt(hex.substr(4, 2), 16);
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      return brightness < 128 ? '#ffffff' : '#000000';
    };
    
    const selectColorPoint = (index) => {
      activePoint.value = index;
    };
    
    const drawColorWheel = () => {
      const canvas = wheelCanvas.value;
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      const center = 150;
      const radius = 120;
      
      // Очищаем canvas
      ctx.clearRect(0, 0, 300, 300);
      
      // Рисуем цветовой круг
      for (let angle = 0; angle < 360; angle += 1) {
        const startAngle = (angle - 0.5) * Math.PI / 180;
        const endAngle = (angle + 0.5) * Math.PI / 180;
        
        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, radius, startAngle, endAngle);
        ctx.closePath();
        
        // Градиент насыщенности
        const saturation = 80;
        const lightness = 50;
        ctx.fillStyle = `hsl(${angle}, ${saturation}%, ${lightness}%)`;
        ctx.fill();
      }
      
      // Центральный круг
      ctx.beginPath();
      ctx.arc(center, center, 40, 0, 2 * Math.PI);
      ctx.fillStyle = '#1a1a2e';
      ctx.fill();
    };
    
    onMounted(() => {
      drawColorWheel();
    });
    
    watch(() => props.colors, () => {
      drawColorWheel();
    });
    
    return {
      wheelCanvas,
      harmonyType,
      activePoint,
      harmonyTypes,
      activeHarmony,
      colorPoints,
      getPointStyle,
      selectColorPoint
    };
  }
};
</script>

<style scoped>
.color-wheel-section {
  background: #1a1a2e;
  border-radius: 20px;
  padding: 25px;
  margin-top: 40px;
  border: 1px solid #2a2a3e;
}

.color-wheel-section h3 {
  margin: 0 0 10px 0;
  color: #ffffff;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-subtitle {
  color: #b0b0c0;
  margin: 0 0 25px 0;
  font-size: 1rem;
  line-height: 1.5;
}

.wheel-controls {
  margin-bottom: 25px;
  padding: 20px;
  background: #2a2a3e;
  border-radius: 12px;
}

.control-group label {
  display: block;
  margin-bottom: 10px;
  color: #ffffff;
  font-weight: 500;
  font-size: 0.95rem;
}

.harmony-select {
  width: 100%;
  padding: 12px 15px;
  background: #3a3a4e;
  border: 1px solid #4a4a5e;
  border-radius: 8px;
  color: #ffffff;
  font-size: 14px;
  transition: all 0.3s;
}

.harmony-select:focus {
  outline: none;
  border-color: #6c63ff;
  box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.2);
}

.wheel-visualization {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 30px;
  margin-bottom: 30px;
}

@media (max-width: 1024px) {
  .wheel-visualization {
    grid-template-columns: 1fr;
  }
}

.color-wheel {
  position: relative;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: #2a2a3e;
  padding: 10px;
}

.wheel-canvas {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.color-point {
  position: absolute;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 3px solid;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.color-point:hover {
  transform: scale(1.2);
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.5);
}

.point-number {
  font-size: 12px;
  font-weight: bold;
  color: inherit;
}

.wheel-legend {
  background: #2a2a3e;
  border-radius: 12px;
  padding: 20px;
}

.wheel-legend h4 {
  margin: 0 0 20px 0;
  color: #ffffff;
  font-size: 1.2rem;
}

.legend-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 25px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 12px 15px;
  background: #3a3a4e;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.legend-item:hover {
  background: #4a4a5e;
  transform: translateX(5px);
}

.legend-item.active {
  border-color: #6c63ff;
  background: rgba(108, 99, 255, 0.1);
}

.legend-color {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 2px solid #ffffff;
  flex-shrink: 0;
}

.legend-info {
  flex: 1;
}

.legend-name {
  color: #ffffff;
  font-weight: 500;
  margin-bottom: 4px;
}

.legend-hex {
  color: #b0b0c0;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 12px;
}

.legend-angle {
  color: #6c63ff;
  font-weight: bold;
  font-size: 14px;
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .color-wheel {
    width: 250px;
    height: 250px;
    margin: 0 auto;
  }
  
  .wheel-visualization {
    text-align: center;
  }
}
</style>
