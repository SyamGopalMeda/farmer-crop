from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from database import init_db
from config import get_settings

# Import routes
from routes import auth, disease_detection, soil_analysis, crop_recommendation, weather, market_prices

settings = get_settings()

# Create FastAPI app
app = FastAPI(
    title="Smart Crop Advisory System",
    description="AI-powered agricultural decision support system for Indian farmers",
    version="1.0.0"
)

# CORS middleware - Allow frontend to access backend
_cors_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    settings.frontend_url,
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=_cors_origins,
    allow_origin_regex=r"https://.*\.onrender\.com",  # Allow any Render-deployed frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database
@app.on_event("startup")
def startup_event():
    init_db()
    print("\n" + "="*60)
    print("[OK] Database initialized")
    print("[OK] Backend API: http://localhost:8000")
    print("[DOCS] API Docs: http://localhost:8000/docs")
    print("="*60 + "\n")

# Include routers
app.include_router(auth.router)
app.include_router(disease_detection.router)
app.include_router(soil_analysis.router)
app.include_router(crop_recommendation.router)
app.include_router(weather.router)
app.include_router(market_prices.router)

# API info endpoint
@app.get("/api")
def api_root():
    return {
        "message": "Smart Crop Advisory System API",
        "version": "1.0.0",
        "status": "operational",
        "docs": "/docs"
    }

# Health check
@app.get("/health")
def health_check():
    from services.disease_detection import disease_model
    return {"status": "healthy", "disease_model_loaded": disease_model.available}

# Serve the built React app (frontend/dist) from the same service, so the
# whole project deploys as one web service. API routes above take priority.
FRONTEND_DIST = Path(__file__).resolve().parent.parent / "frontend" / "dist"

if FRONTEND_DIST.is_dir():
    app.mount("/assets", StaticFiles(directory=FRONTEND_DIST / "assets"), name="assets")

    @app.get("/{full_path:path}", include_in_schema=False)
    def serve_frontend(full_path: str):
        if full_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="Not Found")
        candidate = (FRONTEND_DIST / full_path).resolve()
        if full_path and candidate.is_file() and FRONTEND_DIST in candidate.parents:
            return FileResponse(candidate)
        return FileResponse(FRONTEND_DIST / "index.html")
else:
    @app.get("/")
    def root():
        return api_root()

if __name__ == "__main__":
    import uvicorn
    print("\n[START] Smart Crop Advisory System Backend...")
    print("[BACKEND] http://localhost:8000")
    print("[DOCS] http://localhost:8000/docs")
    print("[TIP] Use 'localhost' not '0.0.0.0' to access from browser\n")
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
