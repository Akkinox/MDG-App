# 🚀 Guía Rápida de Inicio - MDG Web App

## Pasos para ejecutar la aplicación

### 1️⃣ Configurar el Backend

```bash
# Ir a la carpeta del backend
cd backend

# Crear archivo .env con tus credenciales
# (Ver README.md en la carpeta backend para configuración de Gmail)

# Instalar dependencias (si no las has instalado)
npm install

# Ejecutar el servidor
npm start
# El servidor estará en: http://localhost:3000
```

### 2️⃣ Configurar el Frontend

```bash
# En otra terminal, ir a la carpeta del frontend
cd mi-app

# Instalar dependencias (si no las has instalado)
npm install

# Ejecutar el servidor de desarrollo
ng serve
# La aplicación estará en: http://localhost:4200
```

### 3️⃣ Verificar que todo funciona

- Frontend: http://localhost:4200
- Backend Health Check: http://localhost:3000/health
- Backend Test: http://localhost:3000/api/test

---

## 📋 Configuración Inicial Importante

### Para que el correo funcione:

1. **Actualiza el archivo `.env` en la carpeta backend/**

```
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu-correo@gmail.com
EMAIL_PASSWORD=los-16-caracteres-que-google-te-genero
EMAIL_FROM=noreply@mdg.com
```

2. **Obtén tu contraseña de aplicación en Google:**
   - Ve a https://myaccount.google.com/security
   - Busca "Contraseñas de aplicación"
   - Selecciona "Mail" y "Windows"
   - Copia la contraseña (16 caracteres)
   - Pégala en EMAIL_PASSWORD en el archivo .env

### Actualizar datos de contacto:

Ve al archivo `mi-app/src/app/components/contact/contact.html` y actualiza:
- Teléfono
- Email
- Horarios

---

## 🎨 Personalizar la Aplicación

### Cambiar colores:
Edita `mi-app/src/app/app.scss`:
```scss
$primary-color: #003d82;    // Azul marino
$secondary-color: #ffffff;  // Blanco
```

### Cambiar contenido:
- Navbar: `mi-app/src/app/components/navbar/navbar.html`
- Hero: `mi-app/src/app/components/hero/hero.ts`
- About: `mi-app/src/app/components/about/about.html`
- Services: `mi-app/src/app/components/services/services.ts`
- Contact: `mi-app/src/app/components/contact/contact.html`
- Footer: `mi-app/src/app/components/footer/footer.html`

---

## 📞 Contacto y Soporte

Si encuentras algún problema:

1. **Verifica que ambos servidores estén corriendo:**
   - Backend: http://localhost:3000/health
   - Frontend: http://localhost:4200

2. **Abre la consola del navegador (F12)** para ver errores

3. **Revisa los README.md** en cada carpeta para más detalles

---

## ✅ Próximos Pasos

1. ✅ Ejecuta el backend: `cd backend && npm start`
2. ✅ Ejecuta el frontend: `cd mi-app && ng serve`
3. ✅ Abre http://localhost:4200 en tu navegador
4. ✅ Prueba el formulario de contacto
5. ✅ Personaliza los colores, contenido e información

**¡La aplicación está lista para usar y personalizar!**

---

_Creado con ❤️ para MDG - Servicios de Limpieza_
