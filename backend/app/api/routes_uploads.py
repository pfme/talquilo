from fastapi import APIRouter, UploadFile, File, HTTPException
import shutil
import os
import uuid
from typing import List

router = APIRouter(prefix="/api/uploads", tags=["uploads"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/", response_model=List[str])
async def upload_files(files: List[UploadFile] = File(...)):
    """
    Subir múltiples archivos. Retorna lista de URLs relativas.
    """
    uploaded_urls = []
    
    for file in files:
        # Validar tipo de archivo
        if not file.content_type.startswith("image/"):
            continue
            
        # Generar nombre único
        extension = file.filename.split(".")[-1]
        filename = f"{uuid.uuid4()}.{extension}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        
        # Guardar archivo
        try:
            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(file.file, buffer)
            
            # URL relativa para guardar en BD
            url = f"/static/uploads/{filename}"
            uploaded_urls.append(url)
            
        except Exception as e:
            print(f"Error subiendo archivo {file.filename}: {e}")
            
    if not uploaded_urls:
        raise HTTPException(status_code=400, detail="No se pudieron subir archivos válidos")
        
    return uploaded_urls
