# Guía de Despliegue para Red Dead Redemption II Fan Site

## 📁 Estructura del Proyecto
- **Framework**: Astro (v4.x)
- **Output**: Static (pre-renderizado)
- **Hosting Recomendado**: Vercel o Netlify

---

## 🚀 Pasos para Desplegar en Vercel

### 1️⃣ **Preparar el Repositorio en GitHub**
1. Abre una terminal en tu proyecto:
   ```bash
   cd "c:\Users\keury\Downloads\Pagina Web Red Dead Redemption II"
   ```
2. Inicializa Git (si no lo has hecho):
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit - Red Dead Redemption II fan site"
   ```
3. Crea un repositorio en [GitHub](https://github.com/new) y sigue las instrucciones para vincularlo:
   ```bash
   git remote add origin https://github.com/tu-usuario/red-dead-redemption-ii-fan-site.git
   git branch -M main
   git push -u origin main
   ```

### 2️⃣ **Desplegar en Vercel**
1. Ve a [Vercel Dashboard](https://vercel.com/dashboard) e inicia sesión.
2. Haz clic en **"Add New"** > **"Project"**.
3. Selecciona tu repositorio de GitHub (`red-dead-redemption-ii-fan-site`).
4. **Configuración del Proyecto**:
   - **Framework Preset**: Selecciona **Astro**.
   - **Build Command**: `npm run build` (ya está definido en `package.json`).
   - **Output Directory**: `dist` (directorio de salida de Astro).
   - **Install Command**: `npm install` (opcional, Vercel lo detecta automáticamente).
5. Haz clic en **"Deploy"**.

### 3️⃣ **Configuración Adicional en Vercel**
- **Dominio Personalizado**: Ve a **Settings** > **Domains** para agregar un dominio (ej: `rdr2-fan-site.vercel.app`).
- **Variables de Entorno**: No son necesarias para este proyecto estático.
- **Despliegue Automático**: Vercel detecta automáticamente los cambios en la rama `main` y redepliega.

---

## 🌐 Pasos para Desplegar en Netlify

### 1️⃣ **Preparar el Repositorio en GitHub**
Sigue los mismos pasos del **Paso 1** de la sección de Vercel.

### 2️⃣ **Desplegar en Netlify**
1. Ve a [Netlify Dashboard](https://app.netlify.com/) e inicia sesión.
2. Haz clic en **"Add new site"** > **"Import an existing project"**.
3. Selecciona **GitHub** y autoriza el acceso a tu repositorio.
4. Selecciona el repositorio `red-dead-redemption-ii-fan-site`.
5. **Configuración del Build**:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
   - **Node.js Version**: `22.x` (para coincidir con `engines.node` en `package.json`).
6. Haz clic en **"Deploy site"**.

### 3️⃣ **Configuración Adicional en Netlify**
- **Dominio Personalizado**: Ve a **Site settings** > **Domain management** para agregar un dominio.
- **Despliegue Automático**: Netlify redepliega automáticamente al hacer `git push` a la rama `main`.
- **Headers para SEO**: Opcional, puedes agregar headers para cache o seguridad en **Site settings** > **Functions & headers**.

---

## ✅ Verificación Post-Despliegue
1. **Indexación en Buscadores**:
   - Asegúrate de que `public/robots.txt` esté accesible en `https://tu-dominio.com/robots.txt`.
   - Envía tu sitemap a Google Search Console si deseas indexación rápida.

2. **Pruebas Básicas**:
   - Abre tu sitio en un navegador y verifica que:
     - Las imágenes se carguen correctamente.
     - Los enlaces del navbar funcionen (scroll suave).
     - Los modales de personajes se abran al hacer clic.

3. **Monitoreo**:
   - **Vercel**: Ve a **Deployments** para ver logs en tiempo real.
   - **Netlify**: Ve a **Deploys** para monitorear el estado.

---

## 📌 Notas Importantes
- **Astro 4.x**: Este proyecto usa `output: 'static'`, por lo que **no requiere Node.js en producción** (solo para el build).
- **Assets**: Todas las imágenes y fuentes están incluidas en el repositorio, por lo que no hay dependencias externas.
- **Legal**: El sitio incluye un disclaimer en el footer para cumplir con los derechos de Rockstar Games.

---

## 🔗 Enlaces Útiles
- [Documentación de Astro](https://docs.astro.build/)
- [Guía de Despliegue en Vercel](https://vercel.com/docs)
- [Guía de Despliegue en Netlify](https://docs.netlify.com/)
