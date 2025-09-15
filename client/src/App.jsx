import React, { useEffect, useRef, useState } from "react"
import * as Blockly from "blockly/core"
import "blockly/blocks"
import "./index.css"
import "./blockly/blocks.js"
import { javascriptGenerator } from "./blockly/generators.js"
import { initFilters, setConsoleHook, setBackendBaseURL, loadImageFromFile, historyCache } from "./filters.js"
import { toolboxXml } from "./blockly/toolbox.js"

export default function App(){
  const blocklyDivRef = useRef(null)
  const workspaceRef = useRef(null)
  const canvasRef = useRef(null)
  const [log, setLog] = useState("Listo.\n")
  const [history, setHistory] = useState([])

  useEffect(()=>{
    if (!workspaceRef.current) {   // ✅ evita inyecciones dobles
      workspaceRef.current = Blockly.inject(blocklyDivRef.current, {
        toolbox: toolboxXml
      })
      setConsoleHook((msg)=>setLog(p=>p+msg+"\n"))
      setBackendBaseURL("http://localhost:8000")
      initFilters(canvasRef.current)
    }
  },[])

  const runCode = async ()=>{
    try{
      const code = javascriptGenerator.workspaceToCode(workspaceRef.current)
      window.generatedCode = code   // 👈 guardamos el código generado
      const asyncWrapped = `return (async () => { ${code} })();`
      await new Function(asyncWrapped)()
      if(historyCache.length > 0){
        setHistory([...historyCache])
      }
    }catch(e){ setLog(p=>p+"ERROR: "+e.message+"\n") }
  }

  const resetApp = async ()=>{
    if(window.resetAll){
      await window.resetAll()
      setHistory([])   // ✅ limpiar historial mostrado en frontend
    }
  }

  return (
    <div className="app">
      <aside className="left">
        {/* ✅ Solo este div, sin <xml>, <category>, <block> */}
        <div id="blocklyDiv" ref={blocklyDivRef}></div>
      </aside>

      <main className="right">
        <input
          type="file"
          accept="image/*"
          onChange={e=>loadImageFromFile(e.target.files[0])}
        />
        <div style={{marginTop:"10px"}}>
          <button onClick={runCode}>▶ Ejecutar</button>
          <button onClick={resetApp} style={{marginLeft:"10px"}}>⟲ Resetear</button>
        </div>
        <canvas id="preview" ref={canvasRef} width="640" height="480"></canvas>
        <pre className="console">{log}</pre>

        <div className="history-box">
          <h3>📜 Historial</h3>
          <ul>
            {history.map((h,i)=>(
              <li key={i}>
                {h.created_at} → {h.action}
                {h.code && (
                  <pre style={{
                    background:"#111",
                    color:"#0f0",
                    padding:"4px",
                    borderRadius:"4px",
                    overflowX:"auto",
                    whiteSpace:"pre-wrap"   // ✅ respeta saltos de línea
                  }}>
                    {h.code}
                  </pre>
                )}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  )
}
