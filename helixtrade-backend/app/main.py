# app/main.py

from fastapi import FastAPI
from fastapi.responses import JSONResponse

# 👇 NEW: import the CORS middleware
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="HelixTrade API", version="0.1.0")

# 👇 NEW: define which frontends are allowed to call this API (origins)
# In dev, your Next.js runs on http://localhost:3000 (or 127.0.0.1:3000)
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

# 👇 NEW: install the middleware onto FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,        # which sites can talk to us
    allow_credentials=True,       # allow cookies/credentials if needed later
    allow_methods=["*"],          # allow all HTTP methods (GET/POST/PUT/DELETE)
    allow_headers=["*"],          # allow custom headers (Auth, etc.)
)

@app.get("/health")
def health() -> JSONResponse:
    return JSONResponse({"status": "ok", "service": "helixtrade-backend", "version": "0.1.0"})
