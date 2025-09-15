let canvas, ctx
let srcMat = null, grayMat = null
let consoleHook = ()=>{}
let API_BASE = "http://localhost:8000"
export let historyCache = []

export function setConsoleHook(fn){ consoleHook=fn }
export function setBackendBaseURL(url){ API_BASE=url }

export function initFilters(c){
  canvas=c
  ctx=c.getContext("2d")
}

export async function loadImageFromFile(file){
  const img = new Image()
  img.onload = ()=>{
    canvas.width = img.width
    canvas.height = img.height
    ctx.drawImage(img,0,0)
    const cv = window.cv
    srcMat = cv.imread(canvas)
    grayMat = new cv.Mat()
    cv.cvtColor(srcMat, grayMat, cv.COLOR_RGBA2GRAY)
    consoleHook("Imagen cargada")
  }
  img.src = URL.createObjectURL(file)
}

function update(mat){
  window.cv.imshow(canvas, mat)
  srcMat = mat.clone()
  grayMat = new window.cv.Mat()
  window.cv.cvtColor(srcMat, grayMat, window.cv.COLOR_RGBA2GRAY)
}

// ===================================================
// 🔹 Traducción de acciones a código Python/OpenCV
// ===================================================
function toPythonCode(action, params){
  switch(action){
    case "Brillo":
      return `dst = cv.convertScaleAbs(src, alpha=1, beta=${params})`
    case "Contraste":
      return `dst = cv.convertScaleAbs(src, alpha=${1+params/100}, beta=0)`
    case "Invertir":
      return `dst = cv.bitwise_not(src)`
    case "GaussianBlur":
      return `dst = cv.GaussianBlur(src, (5,5), 0)`
    case "Canny":
      return `dst = cv.Canny(src, ${params.t1}, ${params.t2})`
    case "Sobel":
      return `dst = cv.Sobel(src, cv.CV_64F, ${params.dx}, ${params.dy}, ksize=3)`
    default:
      return "# Código no disponible para esta acción"
  }
}

// ===================================================
// 🔹 Filtros
// ===================================================
export async function applyBrightness(val){
  const cv = window.cv
  let dst = new cv.Mat()
  srcMat.convertTo(dst,-1,1,val)
  update(dst); dst.delete()
  consoleHook("Brillo "+val)
  await logAction("Brillo", val)
}

export async function applyContrast(val){
  const cv = window.cv
  let dst = new cv.Mat()
  let alpha = 1 + val/100
  srcMat.convertTo(dst,-1,alpha,0)
  update(dst); dst.delete()
  consoleHook("Contraste "+val)
  await logAction("Contraste", val)
}

export async function invertColors(){
  const cv = window.cv
  let dst = new cv.Mat()
  cv.bitwise_not(srcMat, dst)
  update(dst); dst.delete()
  consoleHook("Invertir colores")
  await logAction("Invertir")
}

export async function gaussianBlur(k=5){
  const cv = window.cv
  let dst = new cv.Mat()
  cv.GaussianBlur(srcMat, dst, new cv.Size(k,k), 0)
  update(dst); dst.delete()
  consoleHook("Gaussian Blur "+k)
  await logAction("GaussianBlur")
}

export async function canny(t1, t2){
  const cv = window.cv
  let dst = new cv.Mat()
  cv.Canny(grayMat, dst, t1, t2)
  update(dst); dst.delete()
  consoleHook("Canny "+t1+"/"+t2)
  await logAction("Canny", {t1, t2})
}

export async function sobel(dx, dy){
  const cv = window.cv
  let dst = new cv.Mat()
  cv.Sobel(grayMat, dst, cv.CV_8U, dx, dy, 3)
  update(dst); dst.delete()
  consoleHook("Sobel dx="+dx+" dy="+dy)
  await logAction("Sobel", {dx, dy})
}

// ===================================================
// 🔹 Backend (Historial)
// ===================================================
export async function logAction(txt, params={}){
  const pyCode = toPythonCode(txt, params)   // 👈 generamos Python/OpenCV
  await fetch(`${API_BASE}/api/history`,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({action:txt, code: pyCode})
  })
  consoleHook("Historial guardado: "+txt+"\n"+pyCode)
}

export async function getHistory(){
  const res = await fetch(`${API_BASE}/api/history`)
  const data = await res.json()
  historyCache = data
  consoleHook("Historial actualizado ("+data.length+" registros)")
}

// ===================================================
// 🔹 Exponer funciones a Blockly
// ===================================================
window.applyBrightness=applyBrightness
window.applyContrast=applyContrast
window.invertColors=invertColors
window.gaussianBlur=gaussianBlur
window.canny=canny
window.sobel=sobel
