# El Impostor 🎮

Un juego de fiesta para pasar el teléfono entre jugadores. Perfecto para reuniones y fiestas.

**Disponible en:** [Jugar Ahora](https://[tu-usuario].github.io/impostor-app/)

## Características ✨

- 🎯 **Juego en tiempo real** - Uno o más impostores entre los jugadores
- 📱 **100% Responsive** - Optimizado para teléfonos móviles
- 🌐 **PWA Ready** - Instala la app en tu móvil usando "Agregar a pantalla de inicio"
- 📊 **13 Categorías** - Más de 1,300 palabras en español
- ✋ **Sin repetición** - Las palabras no se repiten hasta agotar la lista
- 🎬 **Animaciones Suaves** - Transiciones elegantes entre pantallas
- 🌙 **Tema Oscuro Espacial** - Diseño inspirado en Among Us con neón
- 📴 **Funciona sin internet** - Los datos se guardan localmente

## Cómo Jugar 🎲

1. **Selecciona una categoría** - Elige el tema de las palabras
2. **Configura el juego** - Define cantidad de jugadores e impostores
3. **Revela roles** - Cada jugador ve su rol (sin que otros vean)
   - Los jugadores "normales" ven la palabra
   - Los "impostores" NO ven la palabra
4. **Juega** - Los normales dan pistas sin decir la palabra
5. **Los impostores intentan adivinarel resultado**

## Categorías Incluidas 📚

- ⚽ Fútbol - 100+ palabras
- 🎬 Cine - 100+ palabras  
- 🌍 Países - 130+ palabras
- 🇦🇷 Cultura Argentina - 140+ palabras
- 🐾 Animales - 140+ palabras
- 🍽️ Comida - 140+ palabras
- 💻 Tecnología - 140+ palabras
- 👨‍💼 Profesiones - 140+ palabras
- 🏠 Objetos Cotidianos - 140+ palabras
- 📺 Series y TV - 140+ palabras
- 🎮 Videojuegos - 140+ palabras
- 🎵 Música - 160+ palabras
- 🏆 Deportes - 130+ palabras

**Total: 1,600+ palabras en español**

## Stack Tecnológico 🛠️

- **React** - Librería de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS** - Estilos con utilidades
- **Framer Motion** - Animaciones suaves
- **PWA** - Instalable en móviles

## Instalación Local 💻

### Requisitos
- Node.js 18+ 
- npm 8+

### Pasos

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/impostor-app.git
cd impostor-app

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa del build
npm run preview
```

El sitio estará disponible en `http://localhost:3000/impostor-app/`

## Desarrollo 🚀

### Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── CategoryCard.tsx
│   ├── PlayerReveal.tsx
│   ├── RoleCard.tsx
│   └── SetupControls.tsx
├── screens/             # Pantallas principales
│   ├── Home.tsx
│   ├── CategorySelect.tsx
│   ├── GameSetup.tsx
│   ├── RevealRoles.tsx
│   └── RoundEnd.tsx
├── data/
│   └── categories.ts    # 1,600+ palabras en 13 categorías
├── utils/
│   ├── wordSelector.ts  # Lógica de selección de palabras sin repetición
│   └── roleGenerator.ts # Asignación aleatoria de roles
├── App.tsx              # Componente principal
├── index.css            # Estilos globales + Tailwind
└── main.tsx             # Punto de entrada
```

### Scripts Disponibles

```bash
npm run dev       # Iniciar servidor de desarrollo
npm run build     # Construir para producción
npm run preview   # Pre-visualizar build
```

## Despliegue en GitHub Pages 🌐

### Método 1: Automático con GitHub Actions

1. **Crear el repositorio en GitHub**
   - Ir a https://github.com/new
   - Nombre: `impostor-app`
   - Hacer público ✓

2. **Clonar y pushear el código**
   ```bash
   git clone <tu-repo>
   cd impostor-app
   npm install
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **Crear workflow de GitHub Actions**
   - Crear archivo `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: 18
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

4. **Habilitar GitHub Pages**
   - Ir a Settings → Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` / `/(root)`
   - Guardar

5. **Esperar el deploy**
   - Ir a Actions para ver el progreso
   - En ~1 minuto estará disponible en:
   - `https://tu-usuario.github.io/impostor-app/`

### Método 2: Deploy Manual

```bash
# Construir
npm run build

# Crear rama gh-pages si no existe
git checkout --orphan gh-pages

# Limpiar y copiar archivos
npm install -g gh-pages
npx gh-pages -d dist

# La app estará en: https://tu-usuario.github.io/impostor-app/
```

### Método 3: Netlify (Alternativa)

```bash
# Conectar tu repo en netlify.com
# Build command: npm run build
# Publish directory: dist
# Base directory: /
```

## Almacenamiento Local 💾

El juego guarda automáticamente las palabras usadas en localStorage para evitar repeticiones:

```
Key: impostor_used_words
Value: { categoryId: [usadas palabras] }
```

Para limpiar el historial:
```javascript
localStorage.removeItem('impostor_used_words');
```

## Características Futuras 🔮

- [ ] Modo multijugador en línea
- [ ] Agregar más categorías
- [ ] Efectos de sonido y vibración mejorados
- [ ] Dark mode toggle
- [ ] Leaderboards
- [ ] Compartir partidas

## Problemas Comunes 🐛

**El app no carga después de deploy en GitHub Pages**
- Asegúrate que `base: '/impostor-app/'` esté en `vite.config.ts`
- Limpia caché navegador (Ctrl+Shift+Delete)

**Las palabras se repiten**
- Borra localStorage: `localStorage.clear()`
- Recarga la página

**Las animaciones son lentas en móvil**
- Es normal en dispositivos antiguos
- Las animaciones se adaptarán automáticamente

## Contribuciones 🤝

¡Las contribuciones son bienvenidas!

1. Fork el proyecto
2. Crear rama: `git checkout -b feature/MiFeature`
3. Commit: `git commit -m 'Agregar MiFeature'`
4. Push: `git push origin feature/MiFeature`
5. Pull Request

## Sugerencias de Palabras 📝

Para agregar más palabras, edita `src/data/categories.ts`:

```typescript
{
  id: "mi-categoria",
  name: "Mi Categoría",
  words: [
    "palabra1",
    "palabra2",
    // ... más palabras
  ]
}
```

## Licencia 📄

MIT - Usa libremente

## Créditos 🙏

Inspirado en:
- Among Us - Mecánica de impostores
- Codenames - Dinámicas de pistas
- Diseño - Aesthetic neon/cyberpunk

## Soporte 💬

¿Problemas o sugerencias? Abre una issue en GitHub.

---

**¡Diviértete jugando El Impostor! 🎮✨**

Recuerda: Los jugadores normales NO pueden decir la palabra, solo pueden dar pistas.
