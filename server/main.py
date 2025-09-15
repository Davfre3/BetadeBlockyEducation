from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
import aiomysql
import asyncio

app = FastAPI()

# CORS para que el frontend (http://localhost:5173) pueda llamar al backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # en producción pon solo tu dominio
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Conexión a MySQL (ajusta usuario, contraseña y db)
async def get_pool():
    return await aiomysql.create_pool(
        host="localhost",
        port=3306,
        user="root",
        password="12345",
        db="blockly_edu"  # 👈 tu base de datos
    )

@app.on_event("startup")
async def startup():
    app.state.pool = await get_pool()

@app.on_event("shutdown")
async def shutdown():
    app.state.pool.close()
    await app.state.pool.wait_closed()

# ==== ENDPOINTS ====

@app.get("/api/history")
async def get_history():
    async with app.state.pool.acquire() as conn:
        async with conn.cursor(aiomysql.DictCursor) as cur:
            await cur.execute("SELECT id, action, code, created_at FROM history ORDER BY id DESC LIMIT 50")
            rows = await cur.fetchall()
    return rows

@app.post("/api/history")
async def add_history(item: dict = Body(...)):
    action = item.get("action", "")
    code = item.get("code", "")
    async with app.state.pool.acquire() as conn:
        async with conn.cursor() as cur:
            await cur.execute(
                "INSERT INTO history (action, code) VALUES (%s, %s)",
                (action, code)
            )
            await conn.commit()
    return {"ok": True}

@app.delete("/api/history")
async def clear_history():
    async with app.state.pool.acquire() as conn:
        async with conn.cursor() as cur:
            await cur.execute("TRUNCATE TABLE history")
            await conn.commit()
    return {"ok": True, "message": "Historial borrado"}
