<template>
  <div class="palette-exporter">
    <div class="exporter-header">
      <h3>Экспорт палитры</h3>
      <p>Экспортируйте цвета в различных форматах для использования в проектах</p>
    </div>
    
    <div class="export-formats">
      <div class="format-item">
        <button @click="exportFormat = 'css'" class="format-button" :class="{ active: exportFormat === 'css' }">
          <span class="format-icon">🎨</span>
          <span class="format-name">CSS Variables</span>
        </button>
      </div>
      
      <div class="format-item">
        <button @click="exportFormat = 'scss'" class="format-button" :class="{ active: exportFormat === 'scss' }">
          <span class="format-icon">⚡</span>
          <span class="format-name">SCSS Variables</span>
        </button>
      </div>
      
      <div class="format-item">
        <button @click="exportFormat = 'tailwind'" class="format-button" :class="{ active: exportFormat === 'tailwind' }">
          <span class="format-icon">🎯</span>
          <span class="format-name">Tailwind Config</span>
        </button>
      </div>
    </div>
    
    <div class="export-preview">
      <div class="preview-header">
        <h4>Предпросмотр</h4>
        <button @click="copyExportCode" class="copy-code-button">
          Копировать код
        </button>
      </div>
      <pre class="code-block">{{ exportCode }}</pre>
    </div>
    
    <div class="export-actions">
      <button @click="downloadFile" class="download-button">
        📥 Скачать файл
      </button>
      <button @click="sharePalette" class="share-button" v-if="canShare">
        🔗 Поделиться
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  colors: {
    type: Array,
    required: true,
    default: () => []
  },
  paletteName: {
    type: String,
    default: 'Моя палитра'
  }
})

const emit = defineEmits(['export'])

const exportFormat = ref('css')
const showCopied = ref(false)

const canShare = computed(() => {
  return navigator.share && navigator.canShare
})

const exportCode = computed(() => {
  if (props.colors.length === 0) {
    return '// Добавьте цвета в палитру для экспорта'
  }
  
  const name = props.paletteName.replace(/\s+/g, '-').toLowerCase()
  
  switch (exportFormat.value) {
    case 'css':
      return generateCSS(name)
    case 'scss':
      return generateSCSS(name)
    case 'tailwind':
      return generateTailwind(name)
    default:
      return generateCSS(name)
  }
})

const generateCSS = (name) => {
  let css = `/* ${props.paletteName} - CSS Variables */\n:root {\n`
  
  props.colors.forEach((color, index) => {
    css += `  --color-${name}-${index + 1}: ${color.hex};\n`
    css += `  --color-${name}-${index + 1}-rgb: ${color.rgb.replace('rgb(', '').replace(')', '')};\n`
  })
  
  css += '}\n\n'
  css += `/* Использование */\n.element {\n`
  css += `  color: var(--color-${name}-1);\n`
  css += `  background-color: var(--color-${name}-2);\n`
  css += `  border-color: var(--color-${name}-3);\n`
  css += '}'
  
  return css
}

const generateSCSS = (name) => {
  let scss = `// ${props.paletteName} - SCSS Variables\n`
  
  props.colors.forEach((color, index) => {
    scss += `$${name}-${index + 1}: ${color.hex};\n`
  })
  
  scss += '\n// Использование\n.element {\n'
  scss += `  color: $${name}-1;\n`
  scss += `  background-color: $${name}-2;\n`
  scss += `  border: 1px solid $${name}-3;\n`
  scss += '}'
  
  return scss
}

const generateTailwind = (name) => {
  let config = `// ${props.paletteName} - Tailwind Configuration\n`
  config += 'module.exports = {\n'
  config += '  theme: {\n'
  config += '    extend: {\n'
  config += '      colors: {\n'
  
  props.colors.forEach((color, index) => {
    const colorName = `${name}-${index + 1}`
    config += `        '${colorName}': '${color.hex}',\n`
  })
  
  config += '      }\n'
  config += '    }\n'
  config += '  }\n'
  config += '}'
  
  return config
}

const copyExportCode = async () => {
  try {
    await navigator.clipboard.writeText(exportCode.value)
    showCopied.value = true
    
    setTimeout(() => {
      showCopied.value = false
    }, 2000)
    
  } catch (err) {
    const textArea = document.createElement('textarea')
    textArea.value = exportCode.value
    document.body.appendChild(textArea)
    textArea.select()
    document.execCommand('copy')
    document.body.removeChild(textArea)
    
    showCopied.value = true
    setTimeout(() => {
      showCopied.value = false
    }, 2000)
  }
}

const downloadFile = () => {
  const blob = new Blob([exportCode.value], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  const extension = exportFormat.value === 'tailwind' ? 'js' : exportFormat.value
  
  a.href = url
  a.download = `${props.paletteName.replace(/\s+/g, '-').toLowerCase()}.${extension}`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const sharePalette = async () => {
  if (!canShare.value) return
  
  try {
    const shareData = {
      title: props.paletteName,
      text: `Цветовая палитра: ${props.colors.map(c => c.hex).join(', ')}`,
      url: window.location.href
    }
    
    await navigator.share(shareData)
  } catch (err) {
    console.error('Ошибка при отправке:', err)
  }
}
</script>

<style scoped>
.palette-exporter {
  background-color: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 32px;
}

.exporter-header {
  margin-bottom: 24px;
}

.exporter-header h3 {
  margin: 0 0 8px 0;
  color: #2d3748;
  font-size: 1.5rem;
}

.exporter-header p {
  margin: 0;
  color: #718096;
  font-size: 1rem;
}

.export-formats {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.format-item {
  flex: 1;
  min-width: 150px;
}

.format-button {
  width: 100%;
  padding: 20px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background-color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.format-button:hover {
  border-color: #4299e1;
  transform: translateY(-2px);
}

.format-button.active {
  border-color: #4299e1;
  background-color: #ebf8ff;
}

.format-icon {
  font-size: 2rem;
}

.format-name {
  font-weight: 600;
  color: #2d3748;
  font-size: 1rem;
}

.export-preview {
  margin-bottom: 24px;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.preview-header h4 {
  margin: 0;
  color: #2d3748;
  font-size: 1.2rem;
}

.copy-code-button {
  padding: 8px 16px;
  background-color: #4299e1;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.copy-code-button:hover {
  background-color: #3182ce;
  transform: translateY(-1px);
}

.code-block {
  background-color: #2d3748;
  color: #e2e8f0;
  padding: 20px;
  border-radius: 12px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.5;
  overflow-x: auto;
  white-space: pre-wrap;
  margin: 0;
}

.export-actions {
  display: flex;
  gap: 12px;
}

.download-button, .share-button {
  flex: 1;
  padding: 16px 24px;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.download-button:hover, .share-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.download-button {
  background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
  color: white;
}

.share-button {
  background: linear-gradient(135deg, #4299e1 0%, #3182ce 100%);
  color: white;
}

@media (max-width: 768px) {
  .export-formats {
    flex-direction: column;
  }
  
  .format-item {
    min-width: 100%;
  }
  
  .export-actions {
    flex-direction: column;
  }
}
</style>
