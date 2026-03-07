# Guía de Despliegue - El Impostor 🚀

## Opción 1: GitHub Pages (Recomendado) ⭐

### Requisitos
- Cuenta en GitHub (gratuita)
- Git instalado en tu computadora

### Pasos

#### 1. Crear el repositorio en GitHub

1. Ir a https://github.com/new
2. Nombre: `impostor-app`
3. Descripción: "Un juego de fiesta para pasar el teléfono entre jugadores"
4. Seleccionar **Public** ✓
5. **Create repository**

#### 2. Pushear el código

```bash
# En la carpeta del proyecto
git init
git add .
git commit -m "Initial commit: El Impostor game"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/impostor-app.git
git push -u origin main
```

#### 3. Configurar GitHub Pages

1. Ir a **Settings** del repositorio
2. En el menú izquierdo: **Pages**
3. En "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: **gh-pages** / **(root)**
4. **Save**

#### 4. El workflow se ejecutará automáticamente

- Ir a **Actions**
- Verás "Deploy to GitHub Pages" ejecutándose
- En 1-2 minutos estará listo

#### 5. Tu app estará disponible en

```
https://TU-USUARIO.github.io/impostor-app/
```

**¡Listo! 🎉**

---

## Opción 2: Vercel (Alternativa)

### Pasos

1. Ir a https://vercel.com
2. **Sign up with GitHub**
3. Autorizar Vercel
4. **New Project**
5. Importar repositorio `impostor-app`
6. Configurar:
   - Framework: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
7. **Deploy**

Tu app estará en algo como:
```
https://impostor-app-xyz.vercel.app
```

---

## Opción 3: Netlify

### Pasos

1. Ir a https://app.netlify.com
2. **Add new site** → **Import an existing project**
3. Conectar GitHub
4. Seleccionar `impostor-app`
5. Configurar:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. **Deploy site**

Tu app estará en:
```
https://impostor-app-xxxxx.netlify.app
```

---

## Opción 4: Deploy Manual con gh-pages

Si prefieres no usar GitHub Actions:

```bash
# 1. Instalar gh-pages globalmente
npm install -g gh-pages

# 2. Construir
npm run build

# 3. Deploy
npx gh-pages -d dist

# Listo! En 2-3 minutos estará disponible en:
# https://TU-USUARIO.github.io/impostor-app/
```

---

## Troubleshooting 🔧

### El app no carga después del deploy

**Problema:** Página 404 en GitHub Pages

**Solución:**
1. Verifica que `vite.config.ts` tenga:
   ```typescript
   base: '/impostor-app/'
   ```
2. Reconstruye: `npm run build`
3. Pushea nuevamente

### Las palabras se repiten

**Solución:**
```javascript
// En la consola del navegador
localStorage.removeItem('impostor_used_words');
```

### App lenta en móvil

- Normal en dispositivos viejos
- Las animaciones se adaptan automáticamente
- Prueba en una conexión WiFi más rápida

---

## Actualizar después del Deploy 📝

Después de hacer cambios:

```bash
# 1. Haz tus cambios
# 2. Commit y push
git add .
git commit -m "Tu mensaje de commit"
git push origin main

# 3. GitHub Actions automáticamente:
#    - Construye el app
#    - Deploya a GitHub Pages
#    - En 1-2 minutos estará actualizado
```

---

## URL Personalizada (Dominio Propio) 🌐

### Con GitHub Pages + Dominio Personalizado

1. Comprar un dominio (GoDaddy, Namecheap, etc.)
2. En GitHub:
   - Settings → Pages
   - Custom domain: `tudominio.com`
   - Save
   - Esperar verificación de DNS (~24h)
3. Configurar DNS:
   - A: `185.199.108.153`
   - A: `185.199.109.153`
   - A: `185.199.110.153`
   - A: `185.199.111.153`
   - CNAME: `TU-USUARIO.github.io`

---

## Performance Tips 🚀

1. **Minificar:** El build ya lo hace automáticamente
2. **Caché:** Los assets se cachean por nombre
3. **Imágenes:** Usar SVG donde sea posible (lo hacemos)
4. **Código:** Ya está optimizado con tree-shaking

---

## Monitorear el Deploy

### GitHub Actions
- Ir a https://github.com/TU-USUARIO/impostor-app/actions
- Ver logs de cada deploy
- Detectar errores en tiempo real

### Google Analytics (Opcional)
1. Crear cuenta en https://analytics.google.com
2. Agregar ID de seguimiento en `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## Backup del Código 💾

Siempre mantener en GitHub:

```bash
# Verificar que todo esté pusheado
git status  # Debe decir "nothing to commit"
git log     # Ver historial de commits
```

---

¡Tu app ya está online! 🎮✨

**URL:** https://TU-USUARIO.github.io/impostor-app/

Compartir con amigos y ¡que disfruten!
