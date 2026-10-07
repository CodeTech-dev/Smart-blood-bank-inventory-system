from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import inventory, donations, transfusions, auth, settings, predictions

# Create all database tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Blood Bank API")

# This allows your React frontend to talk to FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://bloodline-sable.vercel.app",
                    "https://humble-space-giggle-rj67555rw6r25w6j-5173.app.github.dev"
                   ], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(inventory.router, prefix="/inventory", tags=["Inventory"])
app.include_router(donations.router, prefix="/donations", tags=["Donations"])
app.include_router(transfusions.router, prefix="/transfusions", tags=["Transfusions"])
app.include_router(settings.router, prefix="/settings", tags=["Settings"])
app.include_router(predictions.router, prefix="/predictions", tags=["Predictions"])

@app.get("/")
def root():
    return {"status": "Blood Bank API is running"}