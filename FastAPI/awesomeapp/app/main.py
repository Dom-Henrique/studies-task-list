from fastapi import FastAPI, Request, Form, Depends, HTTPException
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pathlib import Path as fp
from app.modules import Task, create_db_and_tables, SessionDep, get_session
from sqlmodel import select, Session
from datetime import date

BASE_DIR = fp(__file__).resolve().parent.parent
app = FastAPI(dependencies=[Depends(create_db_and_tables, scope="lifespan")])
app.mount("/static", StaticFiles(directory=BASE_DIR/"dist"/"static"), name="static")
templates = Jinja2Templates(directory=BASE_DIR/"templates")


def render_tasks(request: Request, session: Session):
    tasks = [t.model_dump(mode="json") for t in session.exec(select(Task)).all()]
    return templates.TemplateResponse(request=request, name="index.html", context={"tasks": tasks})


@app.get("/", response_class=HTMLResponse)
async def main(request: Request, session: Session = Depends(get_session)):
    return render_tasks(request, session)


@app.post("/reg_task/")
async def reg_task(
    task_name: str = Form(...),
    task_description: str = Form(""),
    task_date: date = Form(...),
    session: Session = Depends(get_session)
):
    task = Task(task_name=task_name, task_date=task_date, task_description=task_description)
    session.add(task)
    session.commit()
    return RedirectResponse("/", status_code=303)


@app.get("/tasks/", response_class=HTMLResponse)
async def read_tasks(request: Request, session: Session = Depends(get_session)):
    return render_tasks(request, session)


@app.delete("/del-task/{task_id}")
async def del_task(task_id: int, session: SessionDep):
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not founded")
    session.delete(task)
    session.commit()
    return {"ok": True}