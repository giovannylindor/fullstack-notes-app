from fastapi import FastAPI 
# middleware for cors 
# allows fe to communicate w/ be
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

origins = [
    'http://localhost:5173',
    'http://localhost'
]

app.add_middleware(CORSMiddleware, allow_origins=origins, 
                   allow_credentials=True, 
                   allow_headers=['*'], 
                   allow_methods=['*'])


@app.get("/")
async def root():
    return {"message": "Hello!"}