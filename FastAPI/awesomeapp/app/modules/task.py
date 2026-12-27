# from pydantic import BaseModel
from typing import Annotated
from fastapi import Depends
from sqlmodel import Field, Session, SQLModel, create_engine, select
from datetime import date
# import os
# from datetime import timezone
class Task(SQLModel,table=True):
    id: int | None = Field(default=None, primary_key=True)
    task_name: str | None = Field(index=True)
    task_description: str
    task_date: date | None = Field(default=True, index=True)
    
sqlite_file_name = "taskDB.db"
sqlite_url = f"sqlite:///{sqlite_file_name}"
connect_args = {"check_same_thread": False}
engine = create_engine(sqlite_url, connect_args=connect_args)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine) # preciso referenciar o que eu quero criar
    
def get_session():
    with Session(engine) as session: yield session
    
SessionDep = Annotated[Session, Depends(get_session)]