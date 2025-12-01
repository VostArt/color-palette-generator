import { colorUtils } from './colorUtils.js';

export const paletteGenerator = {
  // Генерация случайного HEX
  generateRandomHex() {
    return colorUtils.generateRandomHex();
  },

  // Генерация гармоничной палитры
  generateHarmoniousPalette(baseColor = null, count = 5) {
    const colors = [];
    const base = baseColor || this.generateRandomHex();
    
    const hsl = this.hexToHsl(base);
    
    for (let i = 0; i < count; i++) {
      const hue = (hsl.h + (i * 360 / count)) % 360;
      const saturation = Math.min(100, Math.max(20, hsl.s + (Math.random() * 20 - 10)));
      const lightness = Math.min(85, Math.max(15, hsl.l + (Math.random() * 20 - 10)));
      
      colors.push(colorUtils.hslToHex(hue, saturation, lightness));
    }
    
    return colors;
  },

  // Аналогичная палитра
  generateAnalogousPalette(baseColor, count = 5) {
    const colors = [baseColor];
    const hsl = this.hexToHsl(baseColor);
    
    for (let i = 1; i < count; i++) {
      const hue = (hsl.h + (i * 30)) % 360;
      colors.push(colorUtils.hslToHex(hue, hsl.s, hsl.l));
    }
    
    return colors;
  },

  // Монохромная палитра
  generateMonochromaticPalette(baseColor, count = 5) {
    const colors = [];
    const hsl = this.hexToHsl(baseColor);
    
    for (let i = 0; i < count; i++) {
      const lightness = Math.min(95, Math.max(5, hsl.l + (i * (80 / count) - 40)));
      colors.push(colorUtils.hslToHex(hsl.h, hsl.s, lightness));
    }
    
    return colors;
  },

  // Комплементарная палитра
  generateComplementaryPalette(baseColor) {
    const hsl = this.hexToHsl(baseColor);
    const complementaryHue = (hsl.h + 180) % 360;
    
    return [
      baseColor,
      colorUtils.hslToHex(complementaryHue, hsl.s, hsl.l),
      colorUtils.hslToHex((hsl.h + 30) % 360, hsl.s, hsl.l),
      colorUtils.hslToHex((complementaryHue - 30) % 360, hsl.s, hsl.l),
      colorUtils.hslToHex((hsl.h + 60) % 360, hsl.s, Math.min(90, hsl.l + 20))
    ];
  },

  // Триада
  generateTriadicPalette(baseColor) {
    const hsl = this.hexToHsl(baseColor);
    
    return [
      baseColor,
      colorUtils.hslToHex((hsl.h + 120) % 360, hsl.s, hsl.l),
      colorUtils.hslToHex((hsl.h + 240) % 360, hsl.s, hsl.l),
      colorUtils.hslToHex((hsl.h + 60) % 360, hsl.s, Math.min(90, hsl.l + 10)),
      colorUtils.hslToHex((hsl.h + 180) % 360, hsl.s, Math.max(10, hsl.l - 10))
    ];
  },

  // По настроению
  generateMoodPalette(mood, count = 5) {
    let baseHue, saturation, lightness;
    
    switch(mood) {
      case 'calm':
        baseHue = 220;
        saturation = 40;
        lightness = 60;
        break;
      case 'energetic':
        baseHue = 0;
        saturation = 80;
        lightness = 50;
        break;
      case 'professional':
        baseHue = 200;
        saturation = 30;
        lightness = 50;
        break;
      case 'nature':
        baseHue = 120;
        saturation = 60;
        lightness = 40;
        break;
      default:
        baseHue = Math.random() * 360;
        saturation = 50;
        lightness = 50;
    }
    
    const colors = [];
    for (let i = 0; i < count; i++) {
      const hue = (baseHue + (i * 360 / count)) % 360;
      const s = Math.min(100, Math.max(20, saturation + (Math.random() * 20 - 10)));
      const l = Math.min(85, Math.max(15, lightness + (Math.random() * 20 - 10)));
      colors.push(colorUtils.hslToHex(hue, s, l));
    }
    
    return colors;
  },

  // HEX в HSL
  hexToHsl(hex) {
    const rgb = colorUtils.hexToRgb(hex);
    if (!rgb) return { h: 0, s: 0, l: 0 };
    
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;
    
    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      
      h /= 6;
    }
    
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  }
};
