import os

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException
from fastapi.logger import logger
from fastapi.responses import FileResponse
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from fastapi.staticfiles import StaticFiles

load_dotenv()

app = FastAPI()
security = HTTPBasic()

app.mount("/static", StaticFiles(directory="static"))

USERNAME = os.getenv("WEB_USERNAME")
PASSWORD = os.getenv("WEB_PASSWORD")

if not USERNAME or not PASSWORD:
    logger.exception(msg="Environmaent is not set")


def verify_credentials(credentials: HTTPBasicCredentials = Depends(security)):
    if credentials.username != USERNAME or credentials.password != PASSWORD:
        raise HTTPException(status_code=401, detail="Unauthorized")


@app.get("/", dependencies=[Depends(verify_credentials)])
async def get_root():
    return FileResponse("static/index.html")
