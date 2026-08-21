from fastapi import FastAPI 
# middleware for cors 
# allows fe to communicate w/ be
from fastapi.middleware.cors import CORSMiddleware
# modules for DB
from sqlmodel import Field, Session, SQLModel, create_engine, select

# table
class Note(SQLModel, table=True):
    id: str | None = Field(default=None, primary_key=True)
    note: str = Field(index=True, nullable=False)


# sqlite setup 
sqlite_db_url = "sqlite:///./notes.db"
connect_args = {"check_same_thread": False}
engine = create_engine(sqlite_db_url, echo=True, connect_args=connect_args)

def create_db():
    SQLModel.metadata.create_all(engine)


app = FastAPI()

origins = [
    'http://localhost:5173',
    'http://localhost'
]

app.add_middleware(CORSMiddleware, allow_origins=origins, 
                   allow_credentials=True, 
                   allow_headers=['*'], 
                   allow_methods=['*'])


@app.on_event("startup")
def on_startup():
    create_db()

@app.get("/")
async def root():
    return {"message": "Hello!"}

@app.post("/notes/")
def create_note( note: Note ):
    with Session(engine) as session: 
        session.add(note)
        session.commit()
        session.refresh(note)
        return note

@app.get("/notes/")
def get_notes():
    with Session(engine) as session: 
        notes = session.exec(select(Note)).all()
        return notes


@app.delete("/notes/")
def delete_note(id: str): 
    with Session(engine) as session: 
        note = select(Note).where(Note.id == id)
        result = session.exec(note)
        hero = result.one()
        session.delete(hero)
        session.commit()
        all_notes = session.exec(select(Note)).all()
        return all_notes


@app.put("/notes/")
def update_note(id: str , new_note: str):
    with Session(engine) as session:
        note = select(Note).where(Note.id == id)
        result = session.exec(note)
        hero = result.one()

        hero.note = new_note
        session.add(hero)
        session.commit() 
        all_notes = session.exec(select(Note)).all()
        return all_notes