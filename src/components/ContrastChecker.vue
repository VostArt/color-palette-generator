<template>
  <div class="contrast-checker">
    <div class="checker-header">
      <h3>Проверка контрастности</h3>
      <p>Проверьте соответствие стандартам доступности WCAG 2.1</p>
    </div>
    
    <div class="color-pair">
      <div class="color-sample" :style="{ backgroundColor: foregroundColor }">
        <span class="sample-text" :style="{ color: foregroundColor }">Aa</span>
        <div class="color-info">
          <input 
            type="color" 
            v-model="foregroundColor" 
            class="small-color-input"
          >
          <span class="color-value">{{ foregroundColor }}</span>
        </div>
      </div>
      
      <div class="color-sample" :style="{ backgroundColor: backgroundColor }">
        <span class="sample-text" :style="{ color: backgroundColor }">Aa</span>
        <div class="color-info">
          <input 
            type="color" 
            v-model="backgroundColor" 
            class="small-color-input"
          >
          <span class="color-value">{{ backgroundColor }}</span>
        </div>
      </div>
    </div>
    
    <div class="contrast-results">
      <div class="result-item" :class="getResultClass('normal')">
        <div class="result-label">
          <span class="result-icon">{{ getResultIcon('normal') }}</span>
          <span>Обычный текст</span>
        </div>
        <div class="result-details">
          <span class="ratio">{{ contrastRatio.normal.toFixed(2) }}:1</span>
          <span class="level">{{ getLevel('normal') }}</span>
        </div>
      </div>
      
      <div class="result-item" :class="getResultClass('large')">
        <div class="result-label">
          <span class="result-icon">{{ getResultIcon('large') }}</span>
          <span>Крупный текст</span>
        </div>
        <div class="result-details">
          <span class="ratio">{{ contrastRatio.large.toFixed(2) }}:1</span>
          <span class="level">{{ getLevel('large') }}</span>
        </div>
      </div>
    </div>
    
    <div class="recommendations">
      <h4>Рекомендации</h4>
      <ul>
        <li v-for="rec in recommendations" :key="rec">
          {{ rec }}
        </li>
      </ul>
    </div>
    
    <div class="checker-actions">
      <button @click="checkCurrentPalette" class="check-button">
        Проверить текущую палитру
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  colors: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['check-palette'])

const foregroundColor = ref('#2d3748')
const backgroundColor = ref('#ffffff')

const contrastRatio = computed(() => {
  const fg = hexToLuminance(foregroundColor.value)
  const bg = hexToLuminance(backgroundColor.value)
  
  const lighter = Math.max(fg, bg)
  const darker = Math.min(fg, bg)
  
  const ratio = (lighter + 0.05) / (darker + 0.05)
  
  return {
    normal: ratio,
    large: ratio // Для упрощения, обычно для крупного текста требования ниже
  }
})

const recommendations = computed(() => {
  const recs = []
  
  if (contrastRatio.value.normal < 4.5) {
    recs.push('Увеличьте контрастность для обычного текста')
  }
  
  if (contrastRatio.value.large < 3) {
    recs.push('Увеличьте контрастность для крупного текста')
  }
  
  if (contrastRatio.value.normal >= 7) {
    recs.push('Отличная контрастность! Соответствует AAA уровню')
  } else if (contrastRatio.value.normal >= 4.5) {
    recs.push('Хорошая контрастность. Соответствует AA уровню')
  }
  
  if (recs.length === 0) {
    recs.push('Контрастность соответствует всем стандартам')
  }
  
  return recs
})

const getResultClass = (type) => {
  const ratio = contrastRatio.value[type]
  const required = type === 'normal' ? 4.5 : 3
  
  if (ratio >= 7) return 'excellent'
  if (ratio >= required) return 'good'
  return 'poor'
}

const getResultIcon = (type) => {
  const ratio = contrastRatio.value[type]
  const required = type === 'normal' ? 4.5 : 3
  
  if (ratio >= 7) return '✅'
  if (ratio >= required) return '⚠️'
  return '❌'
}

const getLevel = (type) => {
  const ratio = contrastRatio.value[type]
  const required = type === 'normal' ? 4.5 : 3
  
  if (ratio >= 7) return 'AAA'
  if (ratio >= required) return 'AA'
  return 'Недостаточно'
}

const hexToLuminance = (hex) => {
  let r = 0, g = 0, b = 0
  
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16) / 255
    g = parseInt(hex[2] + hex[2], 16) / 255
    b = parseInt(hex[3] + hex[3], 16) / 255
  } else if (hex.length === 7) {
    r = parseInt(hex[1] + hex[2], 16) / 255
    g = parseInt(hex[3] + hex[4], 16) / 255
    b = parseInt(hex[5] + hex[6], 16) / 255
  }
  
  r = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4)
  g = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4)
  b = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4)
  
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const checkCurrentPalette = () => {
  if (props.colors.length >= 2) {
    foregroundColor.value = props.colors[0].hex
    backgroundColor.value = props.colors[props.colors.length - 1].hex
  }
  emit('check-palette', { foreground: foregroundColor.value, background: backgroundColor.value })
}

watch(() => props.colors, (newColors) => {
  if (newColors.length >= 2) {
    foregroundColor.value = newColors[0].hex
    backgroundColor.value = newColors[newColors.length - 1].hex
  }
}, { immediate: true })
</script>

<style scoped>
.contrast-checker {
  background-color: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 32px;
}

.checker-header {
  margin-bottom: 24px;
}

.checker-header h3 {
  margin: 0 0 8px 0;
  color: #2d3748;
  font-size: 1.5rem;
}

.checker-header p {
  margin: 0;
  color: #718096;
  font-size: 1rem;
}

.color-pair {
  display: flex;
  gap: 24px;
  margin-bottom: 32px;
}

.color-sample {
  flex: 1;
  padding: 24px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 180px;
  position: relative;
  overflow: hidden;
}

.color-sample::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(0,0,0,0.1) 25%, transparent 25%),
              linear-gradient(-45deg, rgba(0,0,0,0.1) 25%, transparent 25%),
              linear-gradient(45deg, transparent 75%, rgba(0,0,0,0.1) 75%),
              linear-gradient(-45deg, transparent 75%, rgba(0,0,0,0.1) 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
}

.sample-text {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 20px;
  z-index: 1;
}

.color-info {
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 1;
  background-color: rgba(255, 255, 255, 0.9);
  padding: 8px 12px;
  border-radius: 8px;
}

.small-color-input {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  padding: 0;
}

.color-value {
  font-family: 'Courier New', monospace;
  font-weight: 600;
  font-size: 0.9rem;
}

.contrast-results {
  margin-bottom: 24px;
}

.result-item {
  padding: 16px;
  border-radius: 10px;
  margin-bottom: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.result-item.excellent {
  background-color: #c6f6d5;
  border-left: 4px solid #38a169;
}

.result-item.good {
  background-color: #fed7d7;
  border-left: 4px solid #e53e3e;
}

.result-item.poor {
  background-color: #feebc8;
  border-left: 4px solid #dd6b20;
}

.result-label {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
  color: #2d3748;
}

.result-icon {
  font-size: 1.2rem;
}

.result-details {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.ratio {
  font-family: 'Courier New', monospace;
  font-weight: 700;
  font-size: 1.1rem;
}

.level {
  font-size: 0.85rem;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 4px;
  background-color: rgba(0, 0, 0, 0.1);
}

.recommendations {
  margin-bottom: 24px;
}

.recommendations h4 {
  margin: 0 0 12px 0;
  color: #2d3748;
  font-size: 1.2rem;
}

.recommendations ul {
  margin: 0;
  padding-left: 20px;
}

.recommendations li {
  margin-bottom: 8px;
  color: #4a5568;
  line-height: 1.5;
}

.check-button {
  width: 100%;
  padding: 16px 24px;
  background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.check-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(72, 187, 120, 0.3);
}

@media (max-width: 768px) {
  .color-pair {
    flex-direction: column;
  }
  
  .result-item {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  
  .result-details {
    align-items: flex-start;
  }
}
</style>
