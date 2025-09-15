export const toolboxXml = `
<xml xmlns="https://developers.google.com/blockly/xml">
  <!-- Nivel Básico -->
  <category name="Básico" colour="#38bdf8">
    <block type="img_brightness"/>
    <block type="img_contrast"/>
    <block type="img_invert"/>
    <block type="img_gaussian_blur"/>
  </category>

  <!-- Nivel Intermedio -->
  <category name="Intermedio" colour="#34d399">
    <block type="img_canny"/>
    <block type="img_sobel"/>
    <block type="img_sharpen"/>
    <block type="img_rotate"/>
    <block type="img_scale"/>
    <block type="img_translate"/>
  </category>

  <!-- Nivel Avanzado -->
  <category name="Avanzado" colour="#f87171">
    <block type="img_kmeans"/>
    <block type="img_watershed"/>
  </category>

  <!-- Historial -->
  <category name="Historial" colour="#a78bfa">
    <block type="log_action"/>
    <block type="get_history"/>
  </category>
</xml>
`
