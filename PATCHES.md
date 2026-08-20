# 🔧 Parches para Optimizar PageSpeed

Este archivo contiene las correcciones necesarias para cumplir con las **prácticas recomendadas de PageSpeed**, incluyendo:
- Dimensiones explícitas en imágenes y videos.
- Eliminación de código de depuración (no aplicable en este proyecto).
- Atributos `rel="noopener noreferrer"` en enlaces con `target="_blank"` (no aplicable en este proyecto).

---

## **1️⃣ Correcciones en `src/components/Hero.astro`**
### **Problema**: Imágenes sin `width`/`height` explícitos.
### **Solución**: Agregar dimensiones para evitar **Layout Shifts (CLS)**.

### **Cambios a aplicar**:

#### **Imagen de fondo (`bgHero`)**
**Antes**:
```astro
<Image
  src={bgHero}
  alt="Fondo Red Dead Redemption II"
  class="hero-bg-image"
  loading="eager"
  fetchpriority="high"
/>
```

**Después**:
```astro
<Image
  src={bgHero}
  alt="Fondo Red Dead Redemption II"
  class="hero-bg-image"
  loading="eager"
  fetchpriority="high"
  width={1920}
  height={1080}
/>
```

---

#### **Textura Overlay (`overlayImg`)**
**Antes**:
```astro
<Image src={overlayImg} alt="Textura Overlay" class="texture-image" />
```

**Después**:
```astro
<Image
  src={overlayImg}
  alt="Textura Overlay"
  class="texture-image"
  width={1920}
  height={1080}
/>
```

---

#### **Logo Principal (`logoImg`)**
**Antes**:
```astro
<Image
  src={logoImg}
  alt="Red Dead Redemption II Logo Principal"
  class="hero-main-logo"
  loading="eager"
  fetchpriority="high"
/>
```

**Después**:
```astro
<Image
  src={logoImg}
  alt="Red Dead Redemption II Logo Principal"
  class="hero-main-logo"
  loading="eager"
  fetchpriority="high"
  width={800}
  height={400}
/>
```

---

## **2️⃣ Correcciones en `src/components/WorldMap.astro`**
### **Problema**: Videos sin `width`/`height` explícitos.
### **Solución**: Agregar dimensiones para evitar **Layout Shifts (CLS)**.

### **Cambios a aplicar**:

#### **Video de fondo en paneles de región**
**Antes**:
```astro
<video
  class="panel-video-bg"
  autoplay
  loop
  muted
  playsinline
  aria-hidden="true"
  poster={`/images/posters/${region.id}.jpg`}
>
  <source src={region.videoBg} type="video/mp4" />
</video>
```

**Después**:
```astro
<video
  class="panel-video-bg"
  autoplay
  loop
  muted
  playsinline
  aria-hidden="true"
  poster={`/images/posters/${region.id}.jpg`}
  width={1280}
  height={720}
>
  <source src={region.videoBg} type="video/mp4" />
</video>
```

---

#### **Miniaturas de videos relacionados**
**Antes**:
```astro
<video
  class="thumbnail-video"
  autoplay
  loop
  muted
  playsinline
  aria-hidden="true"
>
  <source src={otherRegion.thumbnail} type="video/mp4" />
</video>
```

**Después**:
```astro
<video
  class="thumbnail-video"
  autoplay
  loop
  muted
  playsinline
  aria-hidden="true"
  width={320}
  height={180}
>
  <source src={otherRegion.thumbnail} type="video/mp4" />
</video>
```

---

## **3️⃣ Verificación Post-Corrección**
Después de aplicar estos cambios, verifica lo siguiente:

### **En PageSpeed Insights**
1. **Core Web Vitals**:
   - **CLS (Cumulative Layout Shift)**: Debe estar en **0.1 o menos**.
   - **LCP (Largest Contentful Paint)**: Debe ser **< 2.5s** (optimizado con `fetchpriority="high"`).

2. **Prácticas Recomendadas**:
   - **Imágenes con dimensiones**: ✅ Todas las imágenes y videos tienen `width`/`height`.
   - **Sin código de depuración**: ✅ No hay `console.log()` en el proyecto.
   - **Enlaces seguros**: ✅ No hay enlaces con `target="_blank"` (no aplicable).

### **En el Navegador**
- Abre las **Herramientas de Desarrollador (F12)** y verifica que:
  - No haya errores de consola.
  - Las imágenes y videos se carguen correctamente.
  - No haya **saltos de diseño** al cargar la página.

---

## **4️⃣ Pasos para Aplicar los Cambios**
1. Abre los archivos `Hero.astro` y `WorldMap.astro` en tu editor de código.
2. Busca los bloques de código **antes** y reemplázalos con los bloques **después**.
3. Guarda los cambios y ejecuta:
   ```bash
   npm run build
   ```
4. Verifica el sitio localmente con:
   ```bash
   npm run preview
   ```
5. Sube los cambios a GitHub:
   ```bash
   git add .
   git commit -m "fix: add explicit width/height to images and videos for PageSpeed"
   git push origin main
   ```

---

## **📌 Notas Importantes**
- **Astro 4.x**: Las imágenes con `<Image>` ya optimizan automáticamente el LCP, pero definir `width`/`height` mejora el CLS.
- **Videos**: Los videos con `autoplay` deben tener `muted` y `playsinline` para funcionar en móviles.
- **Futuras imágenes**: Siempre define `width` y `height` al agregar nuevas imágenes o videos.

---

## **🔗 Enlaces Útiles**
- [Documentación de `<Image>` en Astro](https://docs.astro.build/es/guides/images/)
- [Guía de Core Web Vitals](https://web.dev/vitals/)
- [Optimización de CLS](https://web.dev/cls/)