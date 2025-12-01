<template>
  <div class="color-palette">
    <div class="palette-header">
      <h2>🎨 ГЕНЕРАТОР ЦВЕТОВЫХ ПАЛИТР</h2>
      <p class="subtitle">Создавайте неоновые цветовые схемы для ваших проектов</p>
    </div>

    <div class="controls-panel">
      <div class="controls-group">
        <div class="control-item">
          <label for="colors-count" class="control-label">
            <span class="label-icon">🎯</span>
            Количество цветов
          </label>
          <select 
            id="colors-count" 
            v-model="colorsCount" 
            class="control-select"
          >
            <option value="3">3 цвета</option>
            <option value="5">5 цветов</option>
            <option value="7">7 цветов</option>
          </select>
        </div>

        <div class="control-item">
          <label for="color-format" class="control-label">
            <span class="label-icon">📝</span>
            Формат отображения
          </label>
          <select 
            id="color-format" 
            v-model="colorFormat" 
            class="control-select"
          >
            <option value="hex">HEX (#FFFFFF)</option>
            <option value="rgb">RGB (255, 255, 255)</option>
          </select>
        </div>
      </div>

      <div class="action-buttons">
        <button 
          @click="generateRandomPalette" 
          class="action-button generate"
        >
          <span class="button-icon">🎲</span>
          <span class="button-text">Случайная палитра</span>
        </button>

        <button 
          @click="savePalette" 
          class="action-button save"
          :disabled="!canSave"
        >
          <span class="button-icon">💾</span>
          <span class="button-text">Сохранить палитру</span>
        </button>

        <button 
          @click="clearPalette" 
          class="action-button clear"
          :disabled="palette.length === 0"
        >
          <span class="button-icon">🗑️</span>
          <span class="button-text">Очистить</span>
        </button>
      </div>
    </div>

    <div class="palette-display">
      <div v-if="palette.length === 0" class="empty-state">
        <div class="empty-icon">🎨</div>
        <h3>Палитра пуста</h3>
        <p>Нажмите "Случайная палитра" чтобы создать вашу первую неоновую схему</p>
        <button @click="generateRandomPalette" class="empty-action">
          <span class="action-sparkle">✨</span>
          Создать палитру
        </button>
      </div>

      <div v-else class="colors-container">
        <div class="colors-grid">
          <ColorCard
            v-for="color in palette"
            :key="color.id"
            :color="color"
            :show-format="colorFormat"
            @pin-toggle="togglePinColor"
          />
        </div>
        
        <div class="palette-info">
          <div class="info-item">
            <span class="info-label">Цветов в палитре</span>
            <span class="info-value">{{ palette.length }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Закреплено</span>
            <span class="info-value">{{ pinnedCount }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Последнее обновление</span>
            <span class="info-value">{{ lastUpdate }}</span>
          </div>
        </div>
      </div>
    </div>

    <PalettePreview 
      v-if="palette.length > 0"
      :colors="palette"
    />

    <div v-if="showNotification" class="notification" :class="notificationType">
      <span class="notification-icon">
        {{ notificationIcon }}
      </span>
      <span class="notification-text">{{ notificationMessage }}</span>
      <button @click="showNotification = false" class="notification-close">
        ✕
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import ColorCard from './ColorCard.vue'
import PalettePreview from './PalettePreview.vue'

const palette = ref([])
const colorsCount = ref(5)
const colorFormat = ref('hex')
const showNotification = ref(false)
const notificationMessage = ref('')
const notificationType = ref('success')

onMounted(() => {
  loadSavedPalette()
})

const pinnedCount = computed(() => {
  return palette.value.filter(color => color.pinned).length
})

const lastUpdate = computed(() => {
  if (palette.value.length === 0) return 'Никогда'
  const timestamps = palette.value.map(c => c.createdAt)
  const latest = Math.max(...timestamps)
  const diff = Date.now() - latest
  
  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (minutes < 1) return 'Только что'
  if (minutes < 60) return `${minutes} мин назад`
  if (hours < 24) return `${hours} ч назад`
  return `${days} дн назад`
})

const canSave = computed(() => {
  return palette.value.length > 0
})

const notificationIcon = computed(() => {
  switch (notificationType.value) {
    case 'success': return '✓'
    case 'error': return '✗'
    case 'warning': return '⚠'
    default: return '💡'
  }
})

watch(colorsCount, (newCount) => {
  if (palette.value.length > 0) {
    adjustPaletteSize(parseInt(newCount))
  }
})

const generateRandomPalette = () => {
  const newPalette = []
  const baseHue = Math.floor(Math.random() * 360)
  
  // Сохраняем закрепленные цвета
  const pinnedColors = palette.value.filter(c => c.pinned)
  
  for (let i = 0; i < colorsCount.value; i++) {
    // Если есть закрепленный цвет на этой позиции, используем его
    if (pinnedColors[i]) {
      newPalette.push({ ...pinnedColors[i] })
      continue
    }
    
    // Генерируем неоновый цвет (высокая насыщенность, средняя яркость)
    const hue = (baseHue + (i * 60)) % 360
    const saturation = 80 + Math.random() * 20 // 80-100% насыщенность для неона
    const lightness = 40 + Math.random() * 20 // 40-60% яркость
    
    const hex = hslToHex(hue, saturation, lightness)
    const rgb = hexToRgb(hex)
    
    newPalette.push({
      id: Date.now() + i,
      hex: hex,
      rgb: rgb,
      pinned: false,
      createdAt: Date.now()
    })
  }
  
  palette.value = newPalette
  showNotificationFunc('Неоновая палитра создана!', 'success')
}

const adjustPaletteSize = (newSize) => {
  const currentSize = palette.value.length
  
  if (newSize > currentSize) {
    for (let i = currentSize; i < newSize; i++) {
      const hue = Math.floor(Math.random() * 360)
      const saturation = 80 + Math.random() * 20
      const lightness = 40 + Math.random() * 20
      
      palette.value.push({
        id: Date.now() + i,
        hex: hslToHex(hue, saturation, lightness),
        rgb: hexToRgb(hslToHex(hue, saturation, lightness)),
        pinned: false,
        createdAt: Date.now()
      })
    }
  } else if (newSize < currentSize) {
    let toRemove = currentSize - newSize
    const filteredPalette = []
    const allColors = [...palette.value]
    
    // Удаляем незакрепленные с конца
    for (let i = allColors.length - 1; i >= 0; i--) {
      if (toRemove > 0 && !allColors[i].pinned) {
        toRemove--
      } else {
        filteredPalette.unshift(allColors[i])
      }
    }
    
    palette.value = filteredPalette
  }
  
  showNotificationFunc(`Размер палитры изменен на ${newSize} цветов`, 'info')
}

const togglePinColor = (colorId) => {
  const colorIndex = palette.value.findIndex(c => c.id === colorId)
  if (colorIndex !== -1) {
    palette.value[colorIndex].pinned = !palette.value[colorIndex].pinned
    showNotificationFunc(
      palette.value[colorIndex].pinned 
        ? 'Цвет закреплен' 
        : 'Цвет откреплен',
      'success'
    )
  }
}

const savePalette = () => {
  try {
    localStorage.setItem('neonPalette_v1', JSON.stringify({
      palette: palette.value,
      colorsCount: colorsCount.value,
      colorFormat: colorFormat.value,
      savedAt: Date.now()
    }))
    
    showNotificationFunc('Палитра сохранена!', 'success')
  } catch (error) {
    console.error('Ошибка сохранения:', error)
    showNotificationFunc('Ошибка сохранения палитры', 'error')
  }
}

const loadSavedPalette = () => {
  try {
    const saved = localStorage.getItem('neonPalette_v1')
    if (saved) {
      const data = JSON.parse(saved)
      palette.value = data.palette || []
      colorsCount.value = data.colorsCount || 5
      colorFormat.value = data.colorFormat || 'hex'
      showNotificationFunc('Палитра загружена', 'success')
    }
  } catch (error) {
    console.error('Ошибка загрузки палитры:', error)
  }
}

const clearPalette = () => {
  palette.value = []
  localStorage.removeItem('neonPalette_v1')
  showNotificationFunc('Палитра очищена', 'warning')
}

const showNotificationFunc = (message, type = 'info') => {
  notificationMessage.value = message
  notificationType.value = type
  showNotification.value = true
  
  setTimeout(() => {
    showNotification.value = false
  }, 4000)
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
.color-palette {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.palette-header {
  text-align: center;
  margin-bottom: 50px;
  padding: 40px 20px;
  border-radius: 20px;
  background: rgba(17, 17, 17, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.palette-header h2 {
  color: var(--text-primary);
  margin-bottom: 15px;
  font-size: 2.8rem;
  font-weight: 800;
  letter-spacing: 1px;
}

.subtitle {
  color: var(--text-secondary);
  font-size: 1.3rem;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.controls-panel {
  background: rgba(17, 17, 17, 0.9);
  border-radius: 20px;
  padding: 30px;
  margin-bottom: 40px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.controls-group {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.control-item {
  flex: 1;
  min-width: 250px;
}

.control-label {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 15px;
  font-weight: 600;
  color: var(--text-primary);
  font-size: 1rem;
  letter-spacing: 0.5px;
}

.label-icon {
  font-size: 1.2rem;
}

.control-select {
  width: 100%;
  padding: 16px 20px;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  font-size: 1rem;
  background: rgba(0, 0, 0, 0.5);
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.3s ease;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 20px center;
  background-size: 16px;
}

.control-select:focus {
  outline: none;
  border-color: var(--neon-red);
}

.control-select:hover {
  border-color: rgba(255, 255, 255, 0.3);
}

.action-buttons {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.action-button {
  flex: 1;
  min-width: 200px;
  padding: 20px 30px;
  border: none;
  border-radius: 15px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  position: relative;
  overflow: hidden;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.action-button.generate {
  background: linear-gradient(45deg, var(--neon-red), var(--neon-pink));
  color: white;
}

.action-button.save {
  background: linear-gradient(45deg, var(--neon-green), #00cc88);
  color: white;
}

.action-button.clear {
  background: linear-gradient(45deg, #ff3300, var(--neon-red));
  color: white;
}

.action-button:hover {
  transform: translateY(-5px);
}

.action-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.button-icon {
  font-size: 1.3rem;
}

.palette-display {
  margin-bottom: 50px;
}

.empty-state {
  text-align: center;
  padding: 80px 40px;
  background: rgba(17, 17, 17, 0.9);
  border-radius: 20px;
  border: 2px dashed rgba(255, 255, 255, 0.2);
}

.empty-icon {
  font-size: 5rem;
  margin-bottom: 30px;
  display: block;
  opacity: 0.5;
}

.empty-state h3 {
  color: var(--text-primary);
  margin-bottom: 20px;
  font-size: 2rem;
}

.empty-state p {
  color: var(--text-secondary);
  margin-bottom: 40px;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
  font-size: 1.1rem;
}

.empty-action {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 18px 36px;
  background: linear-gradient(45deg, var(--neon-red), var(--neon-pink));
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.empty-action:hover {
  transform: translateY(-5px);
}

.action-sparkle {
  animation: sparkle 1.5s ease-in-out infinite;
}

@keyframes sparkle {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.9); }
}

.colors-container {
  animation: fadeIn 0.6s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.colors-grid {
  display: flex;
  gap: 25px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  justify-content: center;
}

.palette-info {
  display: flex;
  justify-content: center;
  gap: 50px;
  padding: 25px;
  background: rgba(17, 17, 17, 0.9);
  border-radius: 15px;
  flex-wrap: wrap;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.info-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-width: 150px;
}

.info-label {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 10px;
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.info-value {
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--text-primary);
}

.notification {
  position: fixed;
  bottom: 30px;
  right: 30px;
  padding: 20px 25px;
  border-radius: 15px;
  background: rgba(17, 17, 17, 0.95);
  box-shadow: 
    0 10px 40px rgba(0, 0, 0, 0.5),
    0 0 20px rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  gap: 15px;
  min-width: 350px;
  max-width: 450px;
  z-index: 10000;
  animation: slideInRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  border-left: 5px solid;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.notification.success {
  border-left-color: var(--neon-green);
}

.notification.error {
  border-left-color: var(--neon-red);
}

.notification.warning {
  border-left-color: #ffaa00;
}

.notification.info {
  border-left-color: var(--neon-cyan);
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.notification-icon {
  font-size: 1.5rem;
  font-weight: bold;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
}

.notification-text {
  flex: 1;
  color: var(--text-primary);
  font-weight: 600;
  font-size: 1rem;
}

.notification-close {
  background: none;
  border: none;
  font-size: 1.8rem;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  border-radius: 50%;
}

.notification-close:hover {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.1);
}

@media (max-width: 1024px) {
  .palette-header h2 {
    font-size: 2.2rem;
  }
  
  .controls-group {
    flex-direction: column;
    gap: 25px;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .action-button {
    min-width: 100%;
  }
  
  .palette-info {
    gap: 30px;
    padding: 20px;
  }
}

@media (max-width: 768px) {
  .color-palette {
    padding: 15px;
  }
  
  .palette-header {
    padding: 30px 15px;
    margin-bottom: 30px;
  }
  
  .palette-header h2 {
    font-size: 1.8rem;
  }
  
  .subtitle {
    font-size: 1.1rem;
  }
  
  .controls-panel {
    padding: 20px;
  }
  
  .control-item {
    min-width: 100%;
  }
  
  .colors-grid {
    gap: 15px;
  }
  
  .palette-info {
    flex-direction: column;
    gap: 20px;
  }
  
  .info-item {
    min-width: 100%;
  }
  
  .notification {
    left: 20px;
    right: 20px;
    bottom: 20px;
    min-width: auto;
    max-width: none;
  }
}
</style>
