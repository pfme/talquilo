from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
import secrets

from ..core.database import get_db
from ..core.security import hash_password, verify_password, create_access_token
from ..models.user_model import User, Owner
from ..schemas.user_schema import UserCreate, UserResponse

router = APIRouter(prefix="/api/auth", tags=["auth"])

ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 días

@router.post("/register", response_model=UserResponse)
async def register(user_data: UserCreate, db: Session = Depends(get_db)):
    """
    Registro inteligente de usuarios.
    
    - Si el email NO existe: crea usuario nuevo
    - Si el email YA existe: agrega el rol solicitado
    - Crea perfil de Owner si el rol es 'propietario'
    """
    # Verificar si el usuario ya existe
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    
    if existing_user:
        # Usuario ya existe
        requested_role = user_data.role or 'inquilino'
        
        # Verificar si ya tiene el rol
        if existing_user.has_role(requested_role):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Este email ya está registrado con el rol de {requested_role}"
            )
        
        # Agregar el nuevo rol
        existing_user.add_role(requested_role)
        
        # Si es propietario, crear perfil de owner
        if requested_role == 'propietario':
            existing_user.is_owner = True
            
            # Verificar si ya tiene perfil de owner
            owner_profile = db.query(Owner).filter(Owner.user_id == existing_user.id).first()
            
            if not owner_profile:
                new_owner = Owner(user_id=existing_user.id)
                db.add(new_owner)
        
        db.commit()
        db.refresh(existing_user)
        
        return existing_user
    
    # Usuario nuevo - crear desde cero
    hashed_password = hash_password(user_data.password)
    
    requested_role = user_data.role or 'inquilino'
    
    new_user = User(
        email=user_data.email,
        password_hash=hashed_password,
        full_name=user_data.full_name,
        phone=user_data.phone,
        roles=[requested_role],
        is_owner=(requested_role == 'propietario'),
        verification_token=secrets.token_urlsafe(32)
    )
    
    db.add(new_user)
    db.flush()
    
    # Si es propietario, crear perfil de owner
    if requested_role == 'propietario':
        new_owner = Owner(user_id=new_user.id)
        db.add(new_owner)
    
    db.commit()
    db.refresh(new_user)
    
    return new_user


@router.post("/login")
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    """Login con email y password"""
    print(f"Login attempt for user: {form_data.username}")
    user = db.query(User).filter(User.email == form_data.username).first()
    
    if not user:
        print(f"User not found: {form_data.username}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email o contraseña incorrectos",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not verify_password(form_data.password, user.password_hash):
        print(f"Invalid password for user: {form_data.username}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email o contraseña incorrectos",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not user.active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Usuario inactivo"
        )
    
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email, "roles": user.roles, "is_owner": user.is_owner}, expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": str(user.id),
            "email": user.email,
            "full_name": user.full_name,
            "roles": user.roles,
            "is_owner": user.is_owner
        }
    }
