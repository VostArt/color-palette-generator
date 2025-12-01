<template>
  <div class="export-view">
    <div class="page-header">
      <h1><span class="neon-icon">📤</span> ЭКСПОРТ ПАЛИТР</h1>
      <p class="subtitle">Экспортируйте цвета в форматах CSS, SCSS, Tailwind для ваших проектов</p>
    </div>
    
    <div class="export-content">
      <PaletteExporter 
        :colors="currentPalette" 
        :palette-name="paletteName"
        @export="handleExport"
      />
      
      <div class="additional-formats">
        <h3><span class="icon">🎨</span> Дополнительные форматы</h3>
        
        <div class="formats-grid">
          <div class="format-card">
            <div class="format-header">
              <div class="format-icon">📱</div>
              <h4>Android (XML)</h4>
            </div>
            <div class="format-preview">
              <pre>&lt;?xml version="1.0" encoding="utf-8"?&gt;
&lt;resources&gt;
  &lt;color name="color_primary"&gt;#FF0055&lt;/color&gt;
  &lt;color name="color_secondary"&gt;#00FFAA&lt;/color&gt;
&lt;/resources&gt;</pre>
            </div>
            <button class="copy-button" @click="copyAndroidXML">
              📋 Копировать
            </button>
          </div>
          
          <div class="format-card">
            <div class="format-header">
              <div class="format-icon">🍎</div>
              <h4>iOS (Swift)</h4>
            </div>
            <div class="format-preview">
              <pre>import UIKit

extension UIColor {
    static let colorPrimary = UIColor(hex: "#FF0055")
    static let colorSecondary = UIColor(hex: "#00FFAA")
}</pre>
            </div>
            <button class="copy-button" @click="copyiOSSwift">
              📋 Копировать
            </button>
          </div>
          
          <div class="format-card">
            <div class="format-header">
              <div class="format-icon">📄</div>
              <h4>JSON</h4>
            </div>
            <div class="format-preview">
              <pre>{
  "palette": "My Palette",
  "colors": [
    {"name": "primary", "hex": "#FF0055"},
    {"name": "secondary", "hex": "#00FFAA"}
  ]
}</pre>
            </div>
            <button class="copy-button" @click="copyJSON">
              📋 Копировать
            </button>
          </div>
        </div>
      </div>
      
      <div class="export-tips">
        <h3><span class="icon">💡</span> Советы по экспорту</h3>
        <div class="tips-list">
          <div class="tip-item">
            <div class="tip-icon">🎯</div>
            <div class="tip-content">
              <h4>Используйте семантические имена</h4>
              <p>Давайте цветам осмысленные названия: --color-primary, --color-secondary, --color-accent</p>
            </div>
          </div>
          <div class="tip-item">
            <div class="tip-icon">📝</div>
            <div class="tip-content">
              <h4>Документируйте палитру</h4>
              <p>Добавляйте комментарии с описанием назначения каждого цвета</p>
            </div>
          </div>
          <div class="tip-item">
            <div class="tip-icon">🔧</div>
            <div class="tip-content">
              <h4>Тестируйте на разных устройствах</h4>
              <p>Проверяйте как палитра выглядит на разных экранах и в разном освещении</p>
            </div>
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
import PaletteExporter from '../components/PaletteExporter.vue'

const paletteName = ref('Моя палитра')
const currentPalette = ref([
  { id: 1, hex: '#FF0055', rgb: 'rgb(255, 0, 85)' },
  { id: 2, hex: '#00FFAA', rgb: 'rgb(0, 255, 170)' },
  { id: 3, hex: '#5500FF', rgb: 'rgb(85, 0, 255)' },
  { id: 4, hex: '#FFAA00', rgb: 'rgb(255, 170, 0)' },
  { id: 5, hex: '#00AAFF', rgb: 'rgb(0, 170, 255)' }
])

const handleExport = (format) => {
  console.log(`Экспортировано в формате: ${format}`)
}

const copyAndroidXML = async () => {
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
${currentPalette.value.map((color, index) => `  <color name="color_${index + 1}">${color.hex}</color>`).join('\n')}
</resources>`
  
  try {
    await navigator.clipboard.writeText(xml)
    alert('Android XML скопирован в буфер!')
  } catch (err) {
    console.error('Ошибка копирования:', err)
  }
}

const copyiOSSwift = async () => {
  const swift = `import UIKit

extension UIColor {
${currentPalette.value.map((color, index) => `    static let color${index + 1} = UIColor(hex: "${color.hex}")`).join('\n')}
}`
  
  try {
    await navigator.clipboard.writeText(swift)
    alert('iOS Swift код скопирован в буфер!')
  } catch (err) {
    console.error('Ошибка копирования:', err)
  }
}

const copyJSON = async () => {
  const json = JSON.stringify({
    palette: paletteName.value,
    colors: currentPalette.value.map((color, index) => ({
      name: `color${index + 1}`,
      hex: color.hex,
      rgb: color.rgb
    }))
  }, null, 2)
  
  try {
    await navigator.clipboard.writeText(json)
    alert('JSON скопирован в буфер!')
  } catch (err) {
    console.error('Ошибка копирования:', err)
  }
}
</script>

<style scoped>
.export-view {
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

.export-content {
  display: flex;
  flex-direction: column;
  gap: 50px;
}

.additional-formats {
  background: rgba(17, 17, 17, 0.8);
  border-radius: 20px;
  padding: 40px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.additional-formats h3 {
  color: var(--text-primary);
  margin-bottom: 30px;
  font-size: 1.8rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 15px;
}

.icon {
  font-size: 1.8rem;
  filter: drop-shadow(0 0 5px currentColor);
}

.formats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 25px;
  margin-bottom: 30px;
}

.format-card {
  background: rgba(10, 10, 10, 0.9);
  border-radius: 15px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.format-card:hover {
  transform: translateY(-5px);
  border-color: rgba(237, 137, 54, 0.3);
  box-shadow: 0 20px 40px rgba(237, 137, 54, 0.2);
}

.format-header {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.format-icon {
  font-size: 2rem;
}

.format-header h4 {
  color: var(--text-primary);
  margin: 0;
  font-size: 1.3rem;
  font-weight: 700;
}

.format-preview {
  padding: 20px;
  max-height: 200px;
  overflow-y: auto;
}

.format-preview pre {
  margin: 0;
  color: var(--text-secondary);
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  line-height: 1.4;
  white-space: pre-wrap;
}

.copy-button {
  width: 100%;
  padding: 12px;
  background: rgba(237, 137, 54, 0.2);
  border: 1px solid rgba(237, 137, 54, 0.3);
  border-radius: 0 0 14px 14px;
  color: var(--text-primary);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.copy-button:hover {
  background: rgba(237, 137, 54, 0.3);
  color: #ffaa00;
}

.export-tips {
  background: rgba(17, 17, 17, 0.8);
  border-radius: 20px;
  padding: 40px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.export-tips h3 {
  color: var(--text-primary);
  margin-bottom: 30px;
  font-size: 1.8rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 15px;
}

.tips-list {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.tip-item {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.tip-icon {
  font-size: 2rem;
  min-width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  filter: drop-shadow(0 0 10px currentColor);
}

.tip-content h4 {
  color: var(--text-primary);
  margin-bottom: 8px;
  font-size: 1.2rem;
  font-weight: 600;
}

.tip-content p {
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
  font-size: 1rem;
}

.back-section {
  margin-top: 50px;
  text-align: center;
}

.back-button {
  display: inline-block;
  padding: 15px 35px;
  background: linear-gradient(45deg, #ed8936, #dd6b20);
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
}

.back-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(237, 137, 54, 0.4);
}

@media (max-width: 768px) {
  .export-view {
    padding: 15px;
  }
  
  .page-header {
    padding: 30px 15px;
    margin-bottom: 30px;
  }
  
  h1 {
    font-size: 2rem;
  }
  
  .export-content {
    gap: 30px;
  }
  
  .additional-formats, .export-tips {
    padding: 25px;
  }
  
  .formats-grid {
    grid-template-columns: 1fr;
  }
  
  .tip-item {
    flex-direction: column;
    text-align: center;
    align-items: center;
  }
  
  .tip-icon {
    margin-bottom: 10px;
  }
}
</style>
