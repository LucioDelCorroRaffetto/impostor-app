# 🎮 El Impostor - Proyecto Completado ✨

## Resumen de lo que se creó

### ✅ Estructura del Proyecto

```
impostor-app/
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions CI/CD
├── src/
│   ├── components/
│   │   ├── CategoryCard.tsx        # Tarjeta de categoría
│   │   ├── PlayerReveal.tsx        # Mostrador del jugador
│   │   ├── RoleCard.tsx            # Tarjeta de rol (palabra/impostor)
│   │   └── SetupControls.tsx       # Controles jugadores/impostores
│   ├── screens/
│   │   ├── Home.tsx                # Pantalla de inicio
│   │   ├── CategorySelect.tsx      # Selección de categoría
│   │   ├── GameSetup.tsx           # Configuración del juego
│   │   ├── RevealRoles.tsx         # Revelación de roles (principal)
│   │   └── RoundEnd.tsx            # Final de ronda
│   ├── data/
│   │   └── categories.ts           # 1,600+ palabras (13 categorías)
│   ├── utils/
│   │   ├── wordSelector.ts         # Selección sin repetición + localStorage
│   │   └── roleGenerator.ts        # Generador de roles aleatorio
│   ├── App.tsx                     # Componente principal + routing
│   ├── index.css                   # Estilos globales + animaciones
│   └── main.tsx                    # Punto de entrada React
├── public/
│   └── manifest.json               # Configuración PWA
├── README.md                       # Documentación completa
├── DEPLOYMENT.md                   # Guía de despliegue
├── CONTRIBUTING.md                 # Guía de contribuciones
├── vite.config.ts                  # Config Vite
├── tailwind.config.js              # Config Tailwind
├── postcss.config.js               # Config PostCSS
├── tsconfig.json                   # Config TypeScript
├── .gitignore                      # Archivos ignorados
└── package.json                    # Dependencias y scripts
```

---

## 📊 Estadísticas

### Categorías y Palabras
- **13 Categorías** incluidas
- **1,600+ palabras** en español
- **100-160 palabras** por categoría
- **Sin repeticiones** hasta agotar la lista

### Categorías
1. ⚽ Fútbol (100)
2. 🎬 Cine (100)
3. 🌍 Países (130)
4. 🇦🇷 Cultura Argentina (140)
5. 🐾 Animales (140)
6. 🍽️ Comida (140)
7. 💻 Tecnología (140)
8. 👨‍💼 Profesiones (140)
9. 🏠 Objetos Cotidianos (140)
10. 📺 Series y TV (140)
11. 🎮 Videojuegos (140)
12. 🎵 Música (160)
13. 🏆 Deportes (130)

### Funcionalidades
- ✅ Selección de categoría
- ✅ Configuración de jugadores (3-20)
- ✅ Configuración de impostores (1 a players-1)
- ✅ Asignación aleatoria de roles
- ✅ Revelación individual de roles
- ✅ Protección contra ver otros roles
- ✅ Animaciones suaves Framer Motion
- ✅ LocalStorage para palabras usadas
- ✅ PWA funcional
- ✅ 100% Responsive móvil
- ✅ Tema oscuro espacial/neon
- ✅ Vibraciones en móvil (optional)

---

## 🚀 Cómo Usar

### Desarrollo Local

```bash
# Instalar dependencias
npm install

# Ejecutar dev server
npm run dev

# Ir a http://localhost:3000/impostor-app/
```

### Build para Producción

```bash
# Construir
npm run build

# Verificar build
npm run preview
```

### Deploy en GitHub Pages

1. Git push a main branch
2. GitHub Actions automáticamente:
   - Construye el app
   - Deploya a gh-pages
   - En ~1 minuto estará listo

**URL:** `https://tu-usuario.github.io/impostor-app/`

---

## 💾 Almacenamiento Local

El juego usa `localStorage` para:
- Guardar palabras usadas por categoría
- Evitar repeticiones
- Persistencia en el mismo dispositivo

```javascript
// Key: impostor_used_words
// Value: { categoryId: [usadas palabras] }
```

---

## 🎨 Diseño y Animaciones

### Stack
- **TailwindCSS v3** - estilos con utilidades
- **Framer Motion** - animaciones suaves
- **Diseño Neon** - inspirado en Among Us
- **Tema oscuro** - fondo espacial con estrellas
- **Botones glowing** - efectos neón
- **Transiciones** - entre pantallas suave

### Colores Neon
- 🌸 Pink: `#ff006e`
- 💧 Cyan: `#00d9ff`
- 💜 Purple: `#b900ff`
- 💚 Green: `#39ff14`
- 💛 Yellow: `#ffff00`

### Tema Oscuro
- Fondo: `#050811`
- Fondo secundario: `#0a0e27`
- Fondo tarjetas: Translúcido con blur

---

## 📱 PWA Support

### Características
- Instalable en móvil ("Agregar a pantalla de inicio")
- Funciona offline (con caché)
- Icono adaptable
- Splash screen
- Modo fullscreen en teléfono

### Archivo Manifest
```json
{
  "name": "El Impostor - Party Game",
  "display": "standalone",
  "start_url": "/impostor-app/",
  "theme_color": "#ff006e"
}
```

---

## 🔧 Tecnologías

### Framework
- React 19
- TypeScript 5.9
- Vite 7.3 (ultra rápido)

### UI & Animaciones
- TailwindCSS 3.4
- Framer Motion 12.35
- Lucide Icons (194 iconos)

### Build & Deploy
- Vite (build ultrarrápido)
- TypeScript (type-safe)
- PostCSS (procesamiento CSS)
- GitHub Pages (hosting gratuito)
- GitHub Actions (CI/CD)

---

## 📝 Comandos npm

```bash
npm run dev       # Development server
npm run build     # Build production
npm run preview   # Preview build

# Package.json
{
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  }
}
```

---

## 🎯 Características Principales

### Gameplay
1. **Seleccionar categoría** de 13 opciones
2. **Configurar** # jugadores (3-20) e impostores
3. **Revelar roles** uno a uno sin que otros vean
4. **Jugar** - normales dan pistas, impostores adivinan
5. **Nueva ronda** o cambiar categoría

### UI/UX
- Botones grandes para teléfono
- Animaciones suaves y responsive
- Protección visual entre jugadores
- Feedback visual claro
- Tema atractivo y moderno

### Datos
- 1,600+ palabras españolas
- Sin repeticiones hasta agotar lista
- Almacenamiento local con localStorage
- 13 categorías diversas

---

## 🌐 Deployment

### Opción 1: GitHub Pages (Recomendado)
```bash
git push origin main
# GitHub Actions automáticamente deploya
```

### Opción 2: Vercel
- Conectar GitHub repo
- Deploy automático en cada push

### Opción 3: Netlify
- Drag & drop carpeta `dist`
- O conectar GitHub

---

## 🐛 Troubleshooting

**App no carga después de deploy**
- Verifica `base: '/impostor-app/'` en vite.config.ts

**Palabras se repiten**
- `localStorage.removeItem('impostor_used_words')`

**Animaciones lentas en móvil**
- Normal en dispositivos viejos, se adaptan automáticamente

---

## 📚 Documentación

- [README.md](README.md) - Uso general
- [DEPLOYMENT.md](DEPLOYMENT.md) - Despliegue paso a paso
- [CONTRIBUTING.md](CONTRIBUTING.md) - Cómo contribuir

---

## 🎮 ¡Listo para Jugar!

El app está completamente funcional y listo para:
- ✅ Ejecutar localmente
- ✅ Compartir con amigos
- ✅ Desplegar en GitHub Pages

### Próximos Pasos

1. Ejecutar: `npm run dev`
2. Probar en http://localhost:3000/impostor-app/
3. Hacer commit: `git add . && git commit -m "initial"`
4. Push: `git push origin main`
5. GitHub Pages automáticamente deploya
6. Compartir URL con amigos

---

**¡El Impostor está listo! 🎮✨**

Divertirse en las fiestas, reuniones y eventos con amigos.

---

**Creado con** ❤️ usando React, TypeScript, Vite, TailwindCSS y Framer Motion
