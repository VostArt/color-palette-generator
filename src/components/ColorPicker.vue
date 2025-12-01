<template>
  <div class="color-picker">
    <div class="picker-header">
      <h3>Продвинутая генерация</h3>
    </div>
    
    <div class="base-color-section">
      <label class="section-label">Базовый цвет:</label>
      <div class="color-inputs">
        <input 
          type="color" 
          v-model="baseColor" 
          class="color-input"
          @change="generateFromBaseColor"
        >
        <input 
          type="text" 
          v-model="baseColor" 
          class="color-text"
          placeholder="#FF6B6B"
        >
      </div>
    </div>
    
    <div class="palette-types">
      <label class="section-label">Тип палитры:</label>
      <div class="type-grid">
        <button 
          v-for="type in paletteTypes" 
          :key="type.id"
          @click="selectPaletteType(type)"
          class="type-button"
          :class="{ active: selectedType === type.id }"
        >
          <span class="type-icon">{{ type.icon }}</span>
          <span class="type-name">{{ type.name }}</span>
          <span class="type-desc">{{ type.description }}</span>
        </button>
      </div>
    </div>
    
    <div class="mood-generator">
      <label class="section-label">Настроение палитры:</label>
      <div class="mood-buttons">
        <button 
          v-for="mood in moods" 
          :key="mood.id"
          @click="generateByMood(mood)"
          class="mood-button"
          :style="{ backgroundColor: mood.color }"
        >
          {{ mood.name }}
        </button>
      </div>
    </div>
    
    <button @click="generateAdvancedPalette" class="generate-advanced">
      Сгенерировать продвинутую палитру
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  colorsCount: {
    type: Number,
    default: 5
  }
})

const emit = defineEmits(['generate'])

const baseColor = ref('#4299e1')
const selectedType = ref('analogous')

const paletteTypes = ref([
  { id: 'analogous', name: 'Аналогичная', icon: '🎨', description: 'Соседние цвета' },
  { id: 'monochromatic', name: 'Монохромная', icon: '⚫', description: 'Один цвет, разные оттенки' },
  { id: 'triadic', name: 'Триада', icon: '🔺', description: 'Три равномерных цвета' },
  { id: 'complementary', name: 'Комплементарная', icon: '🔄', description: 'Противоположные цвета' }
])

const moods = ref([
  { id: 'calm', name: 'Спокойная', color: '#8ECAE6' },
  { id: 'energetic', name: 'Энергичная', color: '#FFB703' },
  { id: 'professional', name: 'Профессиональная', color: '#023047' },
  { id: 'natural', name: 'Природная', color: '#219EBC' },
  { id: 'vibrant', name: 'Яркая', color: '#FB8500' }
])

const selectPaletteType = (type) => {
  selectedType.value = type.id
  generateFromBaseColor()
}

const generateFromBaseColor = () => {
  generateAdvancedPalette()
}

const generateByMood = (mood) => {
  // Устанавливаем базовый цвет в зависимости от настроения
  baseColor.value = mood.color
  generateAdvancedPalette()
}

const generateAdvancedPalette = () => {
  const colors = []
  
  // Конвертируем hex в HSL для работы
  const baseHSL = hexToHSL(baseColor.value)
  
  for (let i = 0; i < props.colorsCount; i++) {
    let hue = baseHSL.h
    
    switch (selectedType.value) {
      case 'analogous':
        hue = (baseHSL.h + (i - 2) * 30 + 360) % 360
        break
      case 'monochromatic':
        hue = baseHSL.h
        break
      case 'triadic':
        hue = (baseHSL.h + i * 120) % 360
        break
      case 'complementary':
        hue = (baseHSL.h + i * 180) % 360
        break
    }
    
    // Разные уровни насыщенности и яркости для разнообразия
    const saturation = Math.max(30, Math.min(80, baseHSL.s + (i * 10)))
    const lightness = Math.max(20, Math.min(80, baseHSL.l + (i * 15 - 30)))
    
    const hex = hslToHex(hue, saturation, lightness)
    const rgb = hexToRgb(hex)
    
    colors.push({
      id: Date.now() + i,
      hex: hex,
      rgb: rgb,
      pinned: false,
      createdAt: Date.now()
    })
  }
  
  emit('generate', colors)
}

const hexToHSL = (hex) => {
  let r = 0, g = 0, b = 0
  
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16)
    g = parseInt(hex[2] + hex[2], 16)
    b = parseInt(hex[3] + hex[3], 16)
  } else if (hex.length === 7) {
    r = parseInt(hex[1] + hex[2], 16)
    g = parseInt(hex[3] + hex[4], 16)
    b = parseInt(hex[5] + hex[6], 16)
  }
  
  r /= 255
  g /= 255
  b /= 255
  
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h, s, l = (max + min) / 2
  
  if (max === min) {
    h = s = 0
  } else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break
      case g: h = (b - r) / d + 2; break
      case b: h = (r - g) / d + 4; break
    }
    
    h /= 6
  }
  
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  }
}

const hslToHex = (h, s, l) => {
  h /= 360
  s /= 100
  l /= 100
  
  let r, g, b
  
  if (s === 0) {
    r = g = b = l
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1
      if (t > 1) t -= 1
      if (t < 1/6) return p + (q - p) * 6 * t
      if (t < 1/2) return q
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6
      return p
    }
    
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    
    r = hue2rgb(p, q, h + 1/3)
    g = hue2rgb(p, q, h)
    b = hue2rgb(p, q, h - 1/3)
  }
  
  const toHex = (x) => {
    const hex = Math.round(x * 255).toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase()
}

const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result 
    ? `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})`
    : 'rgb(0, 0, 0)'
}
</script>

<style scoped>
.color-picker {
  background-color: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 32px;
}

.picker-header {
  margin-bottom: 24px;
}

.picker-header h3 {
  margin: 0;
  color: #2d3748;
  font-size: 1.5rem;
}

.base-color-section {
  margin-bottom: 24px;
}

.section-label {
  display: block;
  margin-bottom: 12px;
  font-weight: 600;
  color: #4a5568;
  font-size: 1rem;
}

.color-inputs {
  display: flex;
  gap: 12px;
  align-items: center;
}

.color-input {
  width: 60px;
  height: 60px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  padding: 0;
}

.color-text {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 1rem;
  font-family: 'Courier New', monospace;
}

.color-text:focus {
  outline: none;
  border-color: #4299e1;
}

.palette-types {
  margin-bottom: 24px;
}

.type-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}

.type-button {
  padding: 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background-color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.type-button:hover {
  border-color: #4299e1;
  transform: translateY(-2px);
}

.type-button.active {
  border-color: #4299e1;
  background-color: #ebf8ff;
}

.type-icon {
  font-size: 2rem;
  margin-bottom: 8px;
}

.type-name {
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 4px;
  font-size: 1.1rem;
}

.type-desc {
  font-size: 0.85rem;
  color: #718096;
}

.mood-generator {
  margin-bottom: 24px;
}

.mood-buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.mood-button {
  padding: 12px 20px;
  border: none;
  border-radius: 25px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  flex: 1;
  min-width: 120px;
}

.mood-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.generate-advanced {
  width: 100%;
  padding: 16px 24px;
  background: linear-gradient(135deg, #4299e1 0%, #3182ce 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.generate-advanced:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(66, 153, 225, 0.3);
}

@media (max-width: 768px) {
  .type-grid {
    grid-template-columns: 1fr;
  }
  
  .mood-buttons {
    flex-direction: column;
  }
  
  .mood-button {
    min-width: 100%;
  }
}
</style>
