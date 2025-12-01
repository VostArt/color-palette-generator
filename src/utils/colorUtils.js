// Утилиты для работы с цветами
export const colorUtils = {
  // Генерация случайного HEX цвета
  generateRandomHex() {
    return `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;
  },

  // HEX в RGB
  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  },

  // RGB в HEX
  rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  },

  // HSL в HEX
  hslToHex(h, s, l) {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = n => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  },

  // Яркость цвета
  getBrightness(hex) {
    const rgb = this.hexToRgb(hex);
    return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
  },

  // Контраст между двумя цветами
  getContrastRatio(color1, color2) {
    const rgb1 = this.hexToRgb(color1);
    const rgb2 = this.hexToRgb(color2);
    
    const luminance1 = this.getRelativeLuminance(rgb1.r, rgb1.g, rgb1.b);
    const luminance2 = this.getRelativeLuminance(rgb2.r, rgb2.g, rgb2.b);
    
    const lighter = Math.max(luminance1, luminance2);
    const darker = Math.min(luminance1, luminance2);
    
    return (lighter + 0.05) / (darker + 0.05);
  },

  getRelativeLuminance(r, g, b) {
    const rsrgb = r / 255;
    const gsrgb = g / 255;
    const bsrgb = b / 255;
    
    const rLinear = rsrgb <= 0.03928 ? rsrgb / 12.92 : Math.pow((rsrgb + 0.055) / 1.055, 2.4);
    const gLinear = gsrgb <= 0.03928 ? gsrgb / 12.92 : Math.pow((gsrgb + 0.055) / 1.055, 2.4);
    const bLinear = bsrgb <= 0.03928 ? bsrgb / 12.92 : Math.pow((bsrgb + 0.055) / 1.055, 2.4);
    
    return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
  },

  // Проверка доступности WCAG
  checkWCAG(contrastRatio) {
    if (contrastRatio >= 7) return { level: 'AAA', accessible: true };
    if (contrastRatio >= 4.5) return { level: 'AA', accessible: true };
    if (contrastRatio >= 3) return { level: 'Large Text AA', accessible: true };
    return { level: 'Недостаточно', accessible: false };
  },

  // Получение текстового цвета на основе фона
  getTextColor(backgroundColor) {
    const brightness = this.getBrightness(backgroundColor);
    return brightness < 128 ? '#ffffff' : '#000000';
  }
};
