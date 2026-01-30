from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routes.app_master_routes import router as app_router

# ✅ create app FIRST
app = FastAPI()

# ✅ CORS (important for React frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ include routes AFTER app exists
app.include_router(app_router)


@app.get("/")
def root():
    return {"message": "API running successfully 🚀"}

