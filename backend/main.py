from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import SessionLocal, engine, Base
from models import Task

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/tasks")
def get_tasks():
    db: Session = SessionLocal()
    tasks = db.query(Task).all()
    db.close()
    return tasks

@app.post("/tasks")
def create_task(task: dict):
    db: Session = SessionLocal()

    new_task = Task(
        title=task["title"]
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    db.close()

    return new_task

@app.put("/tasks/{task_id}")
def update_task(task_id: int):
    db: Session = SessionLocal()

    task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    task.completed = not task.completed

    db.commit()

    db.close()

    return {"message": "updated"}

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    db: Session = SessionLocal()

    task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    db.delete(task)
    db.commit()

    db.close()

    return {"message": "deleted"}