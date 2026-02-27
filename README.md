# PROYECTO DE AUTENTICACIÓN - TAREA 3

## REQUISITOS CUMPLIDOS:

✅ **1. Atributos de usuario**: email, password, passwordResetToken, passwordResetTokenExpires, verificado
✅ **2. Modelo Token**: con referencia al usuario, token y fecha creación
✅ **3. Email ejecutado**: implementado en registro y recuperación de password
✅ **4. Email de bienvenida**: con link de verificación de cuenta
✅ **5. Vistas**: login, register, forgot-password, reset-password, dashboard
✅ **6. serializeUser y deserializeUser**: en config/passport.js
✅ **7. Credenciales**: verdaderas (acceso) e incorrectas (error)
✅ **8. Redirección**: al escribir URL directa sin login, redirige a /login
✅ **9. API JWT**: ruta /api/login que devuelve token con credenciales correctas
✅ **10. Recursos protegidos**: /api/bikes requiere token JWT, da error sin token

## CÓMO PROBAR:

1. Clonar repositorio
2. Crear archivo `.env` con tus credenciales:

PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/auth_project
SESSION_SECRET=tu_secreto
JWT_SECRET=tu_jwt_secreto
EMAIL_USER=tu_email@gmail.com
EMAIL_PASS=tu_contraseña_app
CLIENT_URL=http://localhost:3000

3. Instalar dependencias: `npm install`
4. Ejecutar: `npm run dev`
5. Abrir navegador: `http://localhost:3000`

## PROBAR API CON POSTMAN:

**Login (obtener token):**
- POST `http://localhost:3000/api/login`
- Body (JSON):
```json
{
  "email": "tu_email@test.com",
  "password": "123456"
}

Acceder a bicicletas (con token):

GET http://localhost:3000/api/bikes

Header: Authorization: Bearer [token_recibido]

Acceder a bicicletas (sin token):

GET http://localhost:3000/api/bikes

Respuesta: Error 401

TECNOLOGÍAS:
Node.js

Express

MongoDB

Mongoose

Passport (Local y JWT)

Bcrypt

JSON Web Token

Nodemailer

EJS