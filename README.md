# Red Dead Redemption II - Fan Website

![Red Dead Redemption II](https://img.shields.io/badge/Red_Dead_Redemption_II-Fan_Website-%23CC0000.svg?style=for-the-badge)

**Un homenaje interactivo al mundo de *Red Dead Redemption II* de Rockstar Games.**

🔗 **Visita el sitio desplegado en Vercel:** [https://red-dead-redemption-ii.vercel.app/](https://red-dead-redemption-ii.vercel.app/)

---

## 📌 Índice
- [🛠️ Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [⚙️ Requisitos Previos](#-requisitos-previos)
- [📂 Estructura del Proyecto](#-estructura-del-proyecto)
- [🚀 Cómo Ejecutar el Proyecto](#-cómo-ejecutar-el-proyecto)
- [🎮 Secciones del Sitio](#-secciones-del-sitio)
- [🤝 Contribuir](#-contribuir)
- [⚠️ Notas Legales](#-notas-legales)

---

## 🛠️ Tecnologías Utilizadas

---

## 🛠️ Tecnologías Utilizadas
Este proyecto fue construido con las siguientes herramientas y tecnologías:

| Tecnología | Descripción | Documentación |
|------------|-------------|---------------|
| **[Astro](https://astro.build/)** | Framework moderno para sitios estáticos rápidos y optimizados. | [📖 Docs](https://docs.astro.build/) |
| **[TypeScript](https://www.typescriptlang.org/)** | Lenguaje de programación con tipado estático para JavaScript. | [📖 Docs](https://www.typescriptlang.org/docs/) |
| **[TailwindCSS](https://tailwindcss.com/)** | Framework de CSS utilitario para diseñar interfaces rápidamente. | [📖 Docs](https://tailwindcss.com/docs) |
| **[Swiper.js](https://swiperjs.com/)** | Librería para crear carruseles y sliders interactivos. | [📖 Docs](https://swiperjs.com/react) |
| **[GSAP](https://greensock.com/gsap/)** | Librería para animaciones avanzadas. | [📖 Docs](https://greensock.com/docs/) |
| **[Vercel](https://vercel.com/)** | Plataforma de despliegue para alojar el sitio web. | [📖 Docs](https://vercel.com/docs) |

---

## ⚙️ Requisitos Previos

---

## ⚙️ Requisitos Previos
Antes de ejecutar el proyecto, asegúrate de tener instalado lo siguiente en tu sistema:

- **[Node.js](https://nodejs.org/)** (versión **18.0.0** o superior).
- **[npm](https://www.npmjs.com/)** (viene incluido con Node.js) o **[pnpm](https://pnpm.io/)** (opcional).
- Un navegador moderno (Chrome, Firefox, Edge, etc.).

> **Nota:** Puedes verificar las versiones instaladas con:
> ```sh
> node -v
> npm -v
> ```

---

## 📂 Estructura del Proyecto
El proyecto está organizado de la siguiente manera:

```text
/
├── public/                  # Archivos estáticos públicos (videos, favicon, etc.)
│   └── videos/              # Videos de fondo para las secciones
│
├── src/                     # Código fuente del proyecto
│   ├── assets/              # Recursos estáticos
│   │   └── Imagenes/        # Imágenes organizadas por categorías
│   │       ├── Al final/    # Imágenes finales (ej: Gang_Artwork.png)
│   │       ├── Fondo/       # Fondos para secciones
│   │       ├── Logo/        # Logotipos de RDR2 y Rockstar
│   │       ├── Lugares/     # Imágenes de lugares del juego
│   │       ├── Personajes/  # Renders de personajes
│   │       └── Tipografia/  # Fuentes personalizadas
│   │
│   ├── components/          # Componentes reutilizables de Astro
│   │   ├── CharacterCard.astro    # Tarjeta de personaje
│   │   ├── CharacterDetail.astro # Modal con detalles del personaje
│   │   ├── Hero.astro             # Sección principal (hero)
│   │   ├── Navbar.astro           # Barra de navegación
│   │   ├── Preloader.astro        # Pantalla de carga
│   │   ├── StoryTimeline.astro    # Línea de tiempo de la historia
│   │   └── WorldMap.astro         # Mapa interactivo del mundo
│   │
│   ├── data/                # Datos estáticos (JSON, TypeScript)
│   │   └── characters.ts     # Información de los personajes
│   │
│   ├── layouts/             # Plantillas de diseño
│   │   └── Layout.astro      # Layout principal del sitio
│   │
│   └── pages/               # Páginas del sitio
│       └── index.astro       # Página principal
│
├── .astro/                  # Configuración de Astro
├── dist/                    # Archivos generados para producción (se crea al ejecutar `npm run build`)
├── node_modules/            # Dependencias del proyecto (se crea al ejecutar `npm install`)
├── package.json             # Dependencias y scripts del proyecto
├── tsconfig.json            # Configuración de TypeScript
└── README.md                # Este archivo
```

---

## 🚀 Cómo Ejecutar el Proyecto
Sigue estos pasos para ejecutar el proyecto en tu máquina local:

### 1. 📥 Descargar el Proyecto
Puedes obtener el proyecto de dos maneras:

- **Opción 1: Clonar el repositorio** (si está disponible en GitHub):
  ```sh
  git clone https://github.com/tu-usuario/red-dead-redemption-ii.git
  cd red-dead-redemption-ii
  ```

- **Opción 2: Descargar como ZIP** (si el proyecto está en un repositorio o alojado en Vercel):
  1. Descarga el archivo ZIP del proyecto.
  2. Extrae el contenido en una carpeta de tu elección.
  3. Abre una terminal en esa carpeta.

### 2. 🔧 Instalar Dependencias
Una vez en la carpeta raíz del proyecto, ejecuta:

```sh
npm install
```

Esto instalará todas las dependencias necesarias (Astro, TypeScript, TailwindCSS, etc.).

> **Nota:** Si prefieres usar `pnpm`, ejecuta:
> ```sh
> pnpm install
> ```

### 3. ▶️ Ejecutar el Servidor de Desarrollo
Para iniciar el servidor de desarrollo y ver el sitio en tu navegador, ejecuta:

```sh
npm run dev
```

- El sitio estará disponible en: **[http://localhost:4321](http://localhost:4321)**.
- El servidor se recargará automáticamente cuando hagas cambios en el código.

### 4. 🏗️ Construir para Producción
Si deseas generar una versión optimizada para producción (por ejemplo, para desplegarla en Vercel o Netlify), ejecuta:

```sh
npm run build
```

Esto generará una carpeta `dist/` con los archivos estáticos listos para ser desplegados.

### 5. 👀 Previsualizar la Versión de Producción
Para previsualizar la versión de producción localmente, ejecuta:

```sh
npm run preview
```

El sitio estará disponible en: **[http://localhost:4321](http://localhost:4321)** (o el puerto que indique la terminal).

---

## 🎮 Secciones del Sitio
Este sitio web incluye las siguientes secciones interactivas:

| Sección | Descripción |
|---------|-------------|
| **Hero** | Portada principal con el logo de *Red Dead Redemption II* y un fondo temático. |
| **Personajes** | Grid de tarjetas con los miembros de la **Banda de Van der Linde**, incluyendo información detallada en modales. |
| **Historia** | Línea de tiempo interactiva que resume los eventos clave del juego. |
| **Mundo** | Mapa interactivo de las regiones de *Red Dead Redemption II* (New Hanover, West Elizabeth, etc.). |

---

## 🤝 Contribuir
¡Las contribuciones son bienvenidas! Si deseas colaborar con este proyecto, sigue estos pasos:

1. **Haz un fork** del repositorio (si está en GitHub).
2. **Crea una rama** para tu contribución:
   ```sh
   git checkout -b feature/nueva-funcionalidad
   ```
3. **Realiza tus cambios** y asegúrate de que el código funcione correctamente.
4. **Haz commit** de tus cambios:
   ```sh
   git commit -m "Añadida nueva funcionalidad"
   ```
5. **Envía un Pull Request** (PR) al repositorio original.

### 📌 Normas para Contribuir
- Usa **TypeScript** para el código nuevo.
- Sigue el estilo de código existente (formato, nombres de variables, etc.).
- Asegúrate de que el sitio se vea bien en **móvil y escritorio**.
- No incluidas archivos grandes (imágenes, videos) sin optimizar.

---

## ⚠️ Notas Legales
- **Este proyecto es no oficial** y fue creado con fines **educativos y de homenaje** al juego *Red Dead Redemption II*.
- Todos los derechos de *Red Dead Redemption II*, incluyendo imágenes, nombres, logotipos y otros recursos, pertenecen a **Rockstar Games** y **Take-Two Interactive**.
- Este proyecto no está afiliado, avalado o patrocinado por Rockstar Games.
- **No se permite el uso comercial** de este proyecto sin el permiso explícito de los dueños de los derechos.

---

## 📧 Contacto
Si tienes alguna pregunta, sugerencia o encuentras un error, no dudes en:
- Abrir un **issue** en el repositorio (si está disponible).
- Contactarme directamente (si hay información de contacto disponible).

---

¡Disfruta explorando el mundo de *Red Dead Redemption II*! 🤠🔥