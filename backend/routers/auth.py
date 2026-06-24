from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from database import get_db
import resend
import secrets
import os
from datetime import datetime, timedelta
import models, schemas, auth

router = APIRouter()

@router.post("/register", response_model=schemas.UserOut)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    # Check username not taken
    if auth.get_user_by_username(db, user.username):
        raise HTTPException(status_code=400, detail="Username already registered")

    # Check email not taken
    existing_email = db.query(models.User).filter(models.User.email == user.email).first()
    if existing_email:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = models.User(
        username=user.username,
        email=user.email,
        hashed_password=auth.hash_password(user.password),
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@router.post("/login", response_model=schemas.Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):
    user = auth.authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
        )
    token = auth.create_access_token(data={"sub": user.username})
    return {"access_token": token, "token_type": "bearer"}


@router.get("/me", response_model=schemas.UserOut)
def get_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

@router.post("/forgot-password")
def forgot_password(
    request: schemas.ForgotPasswordRequest,
    db: Session = Depends(get_db)
):
    # Always return the same response whether email exists or not
    # This prevents user enumeration attacks
    user = db.query(models.User).filter(
        models.User.email == request.email
    ).first()

    if user:
        # Delete any existing unused tokens for this user
        db.query(models.PasswordResetToken).filter(
            models.PasswordResetToken.user_id == user.id,
            models.PasswordResetToken.used == 0
        ).delete()
        db.commit()

        # Generate a secure token
        token = secrets.token_urlsafe(32)
        expires_at = (datetime.utcnow() + timedelta(minutes=60)).isoformat()

        reset_token = models.PasswordResetToken(
            user_id=user.id,
            token=token,
            expires_at=expires_at,
            used=0
        )
        db.add(reset_token)
        db.commit()

        # Send the email via Resend
        frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
        reset_link = f"{frontend_url}/reset-password?token={token}"

        resend.api_key = os.getenv("RESEND_API_KEY")
        resend.Emails.send({
            "from": "onboarding@resend.dev",
            "to": user.email,
            "subject": "Reset your Blood Bank MS password",
            "html": f"""
                <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
                    <h2 style="color: #A32D2D;">Blood Bank MS</h2>
                    <p>You requested a password reset. Click the button below to set a new password.</p>
                    <p>This link expires in <strong>60 minutes</strong>.</p>
                    <a href="{reset_link}"
                       style="display: inline-block; padding: 12px 24px; background-color: #A32D2D;
                              color: white; text-decoration: none; border-radius: 6px; margin: 16px 0;">
                        Reset Password
                    </a>
                    <p style="color: #666; font-size: 13px;">
                        If you did not request this, ignore this email. Your password will not change.
                    </p>
                    <p style="color: #666; font-size: 13px;">
                        Or copy this link: {reset_link}
                    </p>
                </div>
            """
        })

    return {
        "message": "If an account with that email exists, a reset link has been sent."
    }


@router.post("/reset-password")
def reset_password(
    request: schemas.ResetPasswordRequest,
    db: Session = Depends(get_db)
):
    # Find the token
    reset_token = db.query(models.PasswordResetToken).filter(
        models.PasswordResetToken.token == request.token,
        models.PasswordResetToken.used == 0
    ).first()

    if not reset_token:
        raise HTTPException(
            status_code=400,
            detail="Invalid or already used reset link."
        )

    # Check expiry
    expires_at = datetime.fromisoformat(reset_token.expires_at)
    if datetime.utcnow() > expires_at:
        raise HTTPException(
            status_code=400,
            detail="This reset link has expired. Please request a new one."
        )

    # Validate new password length
    if len(request.new_password) < 8:
        raise HTTPException(
            status_code=400,
            detail="Password must be at least 8 characters."
        )

    # Update the user's password
    user = db.query(models.User).filter(
        models.User.id == reset_token.user_id
    ).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found.")

    user.hashed_password = auth.hash_password(request.new_password)

    # Mark token as used
    reset_token.used = 1

    db.commit()

    return {"message": "Password reset successfully. You can now log in."}