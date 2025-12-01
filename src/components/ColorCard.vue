<template>
  <div 
    class="color-card" 
    :style="{ backgroundColor: color.hex }"
    @click="copyToClipboard"
    :class="{ 'pinned': color.pinned, 'neon-glow': isNeonColor }"
  >
    <div class="color-shine"></div>
    
    <div class="color-info" :class="{ 'dark-text': needsDarkText }">
      <span class="hex-value">{{ color.hex }}</span>
      <span v-if="showFormat === 'rgb'" class="rgb-value">{{ color.rgb }}</span>
      
      <button 
        class="pin-button neon-button"
        @click.stop="togglePin"
        :title="color.pinned ? 'Открепить цвет' : 'Закрепить цвет'"
        :style="pinButtonStyle"
      >
        <span class="pin-icon">{{ color.pinned ? '🔒' : '🔓' }}</span>
        <span class="pin-text">{{ color.pinned ? 'Закреплено' : 'Закрепить' }}</span>
      </button>
      
      <div v-if="copied" class="copy-notification neon-notification">
        <span class="notification-icon">✓</span>
        <span class="notification-text">Скопировано в буфер!</span>
      </div>
    </div>
    
    <div class="color-glow" :style="{ backgroundColor: color.hex }"></div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  color: {
    type: Object,
    required: true
  },
  showFormat: {
    type: String,
    default: 'hex'
  }
})

const emit = defineEmits(['pin-toggle'])

const copied = ref(false)

const needsDarkText = computed(() => {
  if (!props.color.rgb) return false
  const rgb = props.color.rgb.match(/\d+/g)
  if (!rgb) return false
  const [r, g, b] = rgb.map(Number)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.5
})

const isNeonColor = computed(() => {
  const hex = props.color.hex.toLowerCase()
  // Проверяем, является ли цвет неоновым (высокая насыщенность)
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const saturation = max === 0 ? 0 : (max - min) / max
  
  return saturation > 0.7 && max > 200
})

const pinButtonStyle = computed(() => ({
  '--neon-color': props.color.hex,
  'borderColor': props.color.hex + '50'
}))

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(props.color.hex)
    copied.value = true
    
    setTimeout(() => {
      copied.value = false
    }, 2000)
    
  } catch (err) {
    // Fallback для старых браузеров
    const textArea = document.createElement('textarea')
    textArea.value = props.color.hex
    document.body.appendChild(textArea)
    textArea.select()
    
    try {
      document.execCommand('copy')
      copied.value = true
      setTimeout(() => {
        copied.value = false
      }, 2000)
    } finally {
      document.body.removeChild(textArea)
    }
  }
}

const togglePin = () => {
  emit('pin-toggle', props.color.id)
}
</script>

<style scoped>
.color-card {
  position: relative;
  flex: 1;
  min-width: 160px;
  max-width: 220px;
  height: 200px;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 
    0 4px 20px rgba(0, 0, 0, 0.3),
    0 0 0 1px rgba(255, 255, 255, 0.1);
  transform-style: preserve-3d;
  perspective: 1000px;
}

.color-card:hover {
  transform: 
    translateY(-10px) 
    scale(1.03) 
    rotateX(5deg);
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.4),
    0 0 30px rgba(var(--neon-color-rgb), 0.3),
    0 0 60px rgba(var(--neon-color-rgb), 0.2);
  z-index: 10;
}

.color-card.neon-glow:hover {
  animation: neonPulse 2s infinite;
}

@keyframes neonPulse {
  0%, 100% {
    box-shadow: 
      0 20px 40px rgba(0, 0, 0, 0.4),
      0 0 30px rgba(var(--neon-color-rgb), 0.3),
      0 0 60px rgba(var(--neon-color-rgb), 0.2);
  }
  50% {
    box-shadow: 
      0 20px 40px rgba(0, 0, 0, 0.4),
      0 0 40px rgba(var(--neon-color-rgb), 0.4),
      0 0 80px rgba(var(--neon-color-rgb), 0.3);
  }
}

.color-card.pinned {
  box-shadow: 
    0 0 0 3px var(--neon-red),
    0 0 20px var(--neon-red),
    0 0 40px rgba(255, 0, 85, 0.3),
    inset 0 0 20px rgba(255, 255, 255, 0.1);
}

.color-shine {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 60%;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.3),
    transparent
  );
  opacity: 0.4;
  pointer-events: none;
}

.color-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.9),
    rgba(0, 0, 0, 0.7),
    transparent
  );
  color: white;
  font-family: 'Courier New', 'Monaco', monospace;
  font-weight: 600;
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.color-info.dark-text {
  color: #111;
  background: linear-gradient(
    to top,
    rgba(255, 255, 255, 0.9),
    rgba(255, 255, 255, 0.7),
    transparent
  );
}

.hex-value {
  display: block;
  font-size: 1.2rem;
  margin-bottom: 8px;
  letter-spacing: 1px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  font-weight: 700;
}

.rgb-value {
  display: block;
  font-size: 0.9rem;
  opacity: 0.8;
  font-weight: 500;
}

.pin-button {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 8px 15px;
  border: 2px solid;
  border-radius: 25px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
  backdrop-filter: blur(5px);
}

.pin-button:hover {
  background: rgba(0, 0, 0, 0.9);
  transform: scale(1.1);
  box-shadow: 0 0 15px var(--neon-color);
}

.pin-icon {
  font-size: 1rem;
}

.pin-text {
  display: none;
}

.color-card:hover .pin-text {
  display: inline;
}

.copy-notification {
  position: absolute;
  top: 15px;
  left: 15px;
  background: linear-gradient(45deg, var(--neon-red), var(--neon-pink));
  color: white;
  padding: 10px 15px;
  border-radius: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  animation: slideIn 0.3s ease, fadeOut 0.3s ease 1.7s forwards;
  box-shadow: 0 5px 20px rgba(255, 0, 85, 0.4);
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 20;
}

.notification-icon {
  font-size: 1.2rem;
  font-weight: bold;
}

@keyframes slideIn {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes fadeOut {
  to {
    opacity: 0;
    transform: translateX(-100%);
  }
}

.color-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80%;
  height: 80%;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.3;
  pointer-events: none;
  z-index: -1;
  transition: all 0.4s ease;
}

.color-card:hover .color-glow {
  opacity: 0.5;
  filter: blur(60px);
  transform: translate(-50%, -50%) scale(1.2);
}

@media (max-width: 768px) {
  .color-card {
    min-width: 140px;
    height: 180px;
  }
  
  .hex-value {
    font-size: 1rem;
  }
  
  .pin-text {
    display: none !important;
  }
  
  .pin-button {
    padding: 8px;
    width: 36px;
    height: 36px;
    justify-content: center;
  }
}
</style>
