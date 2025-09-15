import { javascriptGenerator } from "blockly/javascript"

// ==== Básico ====
javascriptGenerator.forBlock['img_brightness'] = b =>
  `await applyBrightness(${b.getFieldValue("VAL")});\n`

javascriptGenerator.forBlock['img_contrast'] = b =>
  `await applyContrast(${b.getFieldValue("VAL")});\n`

javascriptGenerator.forBlock['img_invert'] = () =>
  `await invertColors();\n`

javascriptGenerator.forBlock['img_gaussian_blur'] = b =>
  `await gaussianBlur(${b.getFieldValue("K")});\n`

// ==== Intermedio ====
javascriptGenerator.forBlock['img_canny'] = b =>
  `await canny(${b.getFieldValue("T1")},${b.getFieldValue("T2")});\n`

javascriptGenerator.forBlock['img_sobel'] = b =>
  `await sobel(${b.getFieldValue("DX")},${b.getFieldValue("DY")});\n`

javascriptGenerator.forBlock['img_sharpen'] = () =>
  `await sharpen();\n`

javascriptGenerator.forBlock['img_rotate'] = b =>
  `await rotateImage(${b.getFieldValue("ANGLE")});\n`

javascriptGenerator.forBlock['img_scale'] = b =>
  `await scaleImage(${b.getFieldValue("FACTOR")});\n`

javascriptGenerator.forBlock['img_translate'] = b =>
  `await translateImage(${b.getFieldValue("X")}, ${b.getFieldValue("Y")});\n`

// ==== Avanzado ====
javascriptGenerator.forBlock['img_kmeans'] = b =>
  `await segmentKMeans(${b.getFieldValue("K")});\n`

javascriptGenerator.forBlock['img_watershed'] = () =>
  `await watershed();\n`

// ==== Historial ====
javascriptGenerator.forBlock['log_action'] = b => {
  const txt = b.getFieldValue("TXT")
  return `await logAction(${JSON.stringify(txt)});\n`
}

javascriptGenerator.forBlock['get_history'] = () =>
  `await getHistory();\n`

// Exportar para usar en App.jsx
export { javascriptGenerator }
