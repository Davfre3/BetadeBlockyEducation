import * as Blockly from "blockly/core"

Blockly.defineBlocksWithJsonArray([
  // ==== Básico ====
  { "type":"img_brightness", "message0":"Brillo %1", "args0":[{"type":"field_number","name":"VAL","value":20}], "previousStatement":null,"nextStatement":null,"colour":210 },
  { "type":"img_contrast", "message0":"Contraste %1", "args0":[{"type":"field_number","name":"VAL","value":20}], "previousStatement":null,"nextStatement":null,"colour":210 },
  { "type":"img_invert", "message0":"Invertir colores", "previousStatement":null,"nextStatement":null,"colour":210 },
  { "type":"img_gaussian_blur", "message0":"Desenfoque Gaussiano k=%1", "args0":[{"type":"field_number","name":"K","value":5}], "previousStatement":null,"nextStatement":null,"colour":210 },

  // ==== Intermedio ====
  { "type":"img_canny", "message0":"Canny t1 %1 t2 %2", "args0":[{"type":"field_number","name":"T1","value":100},{"type":"field_number","name":"T2","value":200}], "previousStatement":null,"nextStatement":null,"colour":120 },
  { "type":"img_sobel", "message0":"Sobel dx %1 dy %2", "args0":[{"type":"field_number","name":"DX","value":1},{"type":"field_number","name":"DY","value":0}], "previousStatement":null,"nextStatement":null,"colour":120 },
  { "type":"img_sharpen", "message0":"Enfocar imagen (sharpen)", "previousStatement":null,"nextStatement":null,"colour":160 },
  { "type":"img_rotate", "message0":"Rotar %1 grados", "args0":[{"type":"field_number","name":"ANGLE","value":90}], "previousStatement":null,"nextStatement":null,"colour":160 },
  { "type":"img_scale", "message0":"Escalar por %1", "args0":[{"type":"field_number","name":"FACTOR","value":1.5}], "previousStatement":null,"nextStatement":null,"colour":160 },
  { "type":"img_translate", "message0":"Trasladar X %1 Y %2", "args0":[{"type":"field_number","name":"X","value":50},{"type":"field_number","name":"Y","value":50}], "previousStatement":null,"nextStatement":null,"colour":160 },

  // ==== Avanzado ====
  { "type":"img_kmeans", "message0":"Segmentación K-Means (clusters %1)", "args0":[{"type":"field_number","name":"K","value":3}], "previousStatement":null,"nextStatement":null,"colour":0 },
  { "type":"img_watershed", "message0":"Segmentación Watershed", "previousStatement":null,"nextStatement":null,"colour":0 },

  // ==== Historial ====
  { "type":"log_action", "message0":"Guardar en historial: %1", "args0":[{"type":"field_input","name":"TXT","text":"acción"}], "previousStatement":null,"nextStatement":null,"colour":270 },
  { "type":"get_history", "message0":"Obtener historial", "previousStatement":null,"nextStatement":null,"colour":270 }
])
