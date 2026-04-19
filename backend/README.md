# MDG - Backend (Node.js)

Servidor backend para la aplicación web de MDG.

## Estructura del Proyecto

```
backend/
├── controllers/          # Controladores de la lógica de negocio
├── routes/              # Rutas de la API
├── utils/               # Funciones utilitarias
├── .env                 # Variables de entorno
├── server.js            # Archivo principal del servidor
└── package.json         # Dependencias del proyecto
```

## Instalación

1. Navega a la carpeta backend:
```bash
cd backend
```

2. Instala las dependencias:
```bash
npm install
```

## Configuración

1. Crea un archivo `.env` en la carpeta backend con les siguientes variables:

```
PORT=3000
NODE_ENV=development

# Configuración de Nodemailer
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu-email@gmail.com
EMAIL_PASSWORD=tu-contraseña-aplicación
EMAIL_FROM=noreply@mdg.com

# Configuración del servidor
CORS_ORIGIN=http://localhost:4200
```

### Configurar Gmail para Nodemailer

1. Habilita "Acceso de contraseña de aplicación" en tu cuenta de Gmail:
   - Ve a [Google Account Security](https://myaccount.google.com/security)
   - Busca "Contraseñas de aplicación"
   - Selecciona "Mail" y "Windows"
   - Copia la contraseña generada
   - Pégala en EMAIL_PASSWORD en el archivo .env

## Ejecutar el Servidor

```bash
npm start
```

El servidor se ejecutará en `http://localhost:3000`

## Endpoints de la API

### 1. Enviar Email de Contacto
**POST** `/api/send-email`

Body:
```json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "phone": "+34 612 345 678",
  "company": "Mi Empresa",
  "message": "Me gustaría solicitar un presupuesto para limpiar nuestro edificio."
}
```

Response:
```json
{
  "success": true,
  "message": "Email enviado correctamente. Nos contactaremos pronto."
}
```

### 2. Test de API
**GET** `/api/test`

Response:
```json
{
  "message": "API de emails está funcionando correctamente"
}
```

### 3. Health Check
**GET** `/health`

Response:
```json
{
  "status": "OK",
  "message": "Backend MDG está funcionando correctamente"
}
```

## Dependencias

- **express**: Framework web minimalista
- **cors**: Middleware para CORS
- **nodemailer**: Librería para enviar emails
- **body-parser**: Middleware para parsear JSON
- **dotenv**: Cargar variables de entorno

## Notas Importantes

- Asegúrate de tener configuradas las variables de entorno correctamente
- El servidor debe estar ejecutándose en el puerto 3000 para que Angular pueda conectarse
- En producción, actualiza CORS_ORIGIN con tu dominio real
- Los emails requieren una configuración válida de SMTP

## Desarrollo

Para cambios en tiempo real, puedes usar `nodemon`:

```bash
npm install -D nodemon
```

Luego actualiza el script start en package.json:
```json
"start": "nodemon server.js"
```

## Licencia

MIT
