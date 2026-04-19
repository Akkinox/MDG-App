# MDG - Sitio Web Informativo

Aplicación web moderna para MDG - Servicios de Limpieza y Venta de Insumos de Aseo.

## 🏢 Descripción

MDG es una empresa dedicada a:
- **Servicios de Limpieza Profesional**: Limpieza de edificios, mantenimiento continuo, desinfección, etc.
- **Venta de Insumos de Aseo**: Distribución de productos de limpieza de calidad.

Este proyecto es una aplicación web informativa con funcionalidad de contacto que permite a los clientes potenciales solicitar presupuestos.

## 🎨 Características

- ✅ Navbar pegajoso con navegación suave
- ✅ Sección Hero con llamada a la acción
- ✅ Información sobre la empresa
- ✅ Catálogo de servicios
- ✅ Formulario de contacto con validación
- ✅ Footer con enlaces rápidos
- ✅ Diseño responsivo (mobile-friendly)
- ✅ Colores corporativos: Azul Marino (#003D82) y Blanco
- ✅ Envío de emails con Node.js

## 🛠️ Tecnologías Utilizadas

### Frontend
- **Angular 18+**: Framework principal
- **TypeScript**: Lenguaje de programación
- **SCSS**: Estilos avanzados
- **RxJS**: Manejo de observables
- **Standalone Components**: Última arquitectura de Angular

### Backend
- **Node.js**: Runtime de JavaScript
- **Express**: Framework web
- **Nodemailer**: Envío de emails
- **CORS**: Manejo de solicitudes cross-origin
- **dotenv**: Variables de entorno

## 📁 Estructura del Proyecto

```
free/
├── mi-app/                    # Frontend Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/    # Componentes de la app
│   │   │   │   ├── navbar/
│   │   │   │   ├── hero/
│   │   │   │   ├── about/
│   │   │   │   ├── services/
│   │   │   │   ├── contact/
│   │   │   │   └── footer/
│   │   │   ├── services/      # Servicios (emails, etc)
│   │   │   ├── app.ts         # Componente principal
│   │   │   └── app.scss       # Estilos globales
│   │   ├── main.ts            # Entry point
│   │   └── styles.scss        # Estilos globales
│   ├── angular.json           # Configuración de Angular
│   ├── package.json           # Dependencias
│   └── README.md              # Documentación
│
└── backend/                   # Backend Node.js
    ├── controllers/           # Lógica de negocio
    ├── routes/                # Rutas de API
    ├── utils/                 # Funciones utilitarias
    ├── .env                   # Variables de entorno
    ├── server.js              # Servidor principal
    ├── package.json           # Dependencias
    └── README.md              # Documentación
```

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js 18+ instalado
- npm o yarn
- Editor de código (VS Code recomendado)

### 1. Instalación del Frontend (Angular)

```bash
cd mi-app
npm install
```

**Ejecutar el servidor de desarrollo:**
```bash
ng serve
```

El frontend estará disponible en `http://localhost:4200`

### 2. Instalación del Backend (Node.js)

```bash
cd ../backend
npm install
```

**Configurar variables de entorno:**
Crea un archivo `.env` en la carpeta `backend/` con:

```env
PORT=3000
NODE_ENV=development

# Variables de email (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu-email@gmail.com
EMAIL_PASSWORD=tu-contraseña-aplicación
EMAIL_FROM=noreply@mdg.com

CORS_ORIGIN=http://localhost:4200
```

**Configuración de Gmail:**
1. Ve a [Google Account Security](https://myaccount.google.com/security)
2. Habilita "Acceso de contraseña de aplicación"
3. Selecciona "Mail" y "Windows"
4. Copia la contraseña generada e insértala en `.env`

**Ejecutar el servidor backend:**
```bash
npm start
```

El backend estará disponible en `http://localhost:3000`

## 📝 Uso de la Aplicación

### Frontend
1. Abre `http://localhost:4200` en tu navegador
2. Navega por las diferentes secciones:
   - **Inicio**: Landing page con información principal
   - **Sobre Nosotros**: Información sobre MDG
   - **Servicios**: Catálogo de servicios
   - **Contacto**: Formulario para solicitar presupuestos
3. El formulario de contacto enviará un email al backend

### Backend
- **Health Check**: `GET http://localhost:3000/health`
- **Test API**: `GET http://localhost:3000/api/test`
- **Enviar Email**: `POST http://localhost:3000/api/send-email`

## 🔧 Personalización

### Colores
Los colores están definidos en:
- Frontend: `src/app/app.scss` y `src/styles.scss`
- Variables: `--primary-color: #003d82;` (Azul marino)
- Variables: `--secondary-color: #ffffff;` (Blanco)

### Contenido
Edita los archivos HTML de los componentes en `src/app/components/`

### Información de Contacto
Actualiza los datos en:
- Navbar: `src/app/components/navbar/navbar.ts`
- Footer: `src/app/components/footer/footer.html`
- Contact: `src/app/components/contact/contact.html`

## 📧 Gestión de Emails

El formulario de contacto envía dos emails:

1. **Email al Administrador**: Recibe el mensaje del cliente
2. **Email de Confirmación**: Se envía al cliente confirmando la recepción

Los emails usan plantillas HTML personalizadas con los colores corporativos.

## 🌐 Despliegue en Producción

### Frontend (Vercel, Netlify, GitHub Pages)
```bash
cd mi-app
ng build --configuration production
```

### Backend (Heroku, Railway, AWS)
1. Crea una cuenta en tu proveedor elegido
2. Configura las variables de entorno en producción
3. Deploy usando los comandos específicos del proveedor

**Ejemplo con Railway:**
```bash
npm install -g @railway/cli
railway link
railway up
```

## 📱 Responsividad

La aplicación es 100% responsiva y se adapta a:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Computadoras (1200px+)

## ✨ Características Futuras

- [ ] Agregar sección de testimoniios
- [ ] Integrar giselle pago online
- [ ] Dashboard de administración
- [ ] Sistema de órdenes e historial
- [ ] Chat en vivo
- [ ] Aplicación móvil nativa

## 📄 Análisis de Errores

### Email no se envía
1. Verifica que `.env` esté configurado correctamente
2. Comprueba que el backend está ejecutándose (`http://localhost:3000/health`)
3. Revisa si CORS está habilitado
4. En Gmail, verifica que tengas habilitado "Aplicaciones menos seguras"

### Frontend no conecta con Backend
1. Verifica que el backend está corriendo en puerto 3000
2. Comprueba que la URL en `email.service.ts` es correcta
3. Abre la consola del navegador y busca errores CORS

## 🤝 Contribuir

Si deseas mejorar este proyecto:
1. Crea un fork
2. Crea una rama para tu feature
3. Haz commit de tus cambios
4. Abre un Pull Request

## 📞 Soporte

Para preguntas o problemas:
- Revisa el `README.md` en cada carpeta
- Consulta la documentación oficial de [Angular](https://angular.dev)
- Consulta la documentación oficial de [Express](https://expressjs.com)

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver `LICENSE` para más detalles.

---

**Hecho con ❤️ para MDG**
