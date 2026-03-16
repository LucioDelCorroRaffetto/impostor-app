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

## 🤖 Características de IA

### Categorías Generadas por IA

Además de las 13 categorías predefinidas, puedes crear categorías personalizadas usando IA:

#### **✨ Categoría Personalizada**
- Escribe cualquier tema (ej: "Películas de terror", "Videojuegos de los 90s")
- La IA genera 30 palabras nuevas en español relacionadas con el tema
- Visualiza un preview antes de usarla
- Opción para regenerar las palabras si no te gustan

#### **🎲 Categoría Absurda**
- Genera automáticamente una categoría aleatoria absurda
- La IA crea tanto el nombre como las palabras
- Ejemplos: "Cosas que diría un villano", "Objetos en una nave espacial"
- Perfecto para jugar algo impredecible

### Tecnología

- **OpenRouter API** - Acceso a múltiples modelos de IA (GPT-4, Claude, etc.)
- **Serverless Proxy** - API key protegida en el backend (Vercel Functions)
- **Caché Local** - Las categorías generadas se guardan 7 días
- **Validación de Palabras** - Todas las palabras se validan antes de usarlas
  - Solo palabras en español
  - Sin frases multi-palabra
  - Mínimo 3 caracteres
  - Sin duplicados

### Cómo Usar

1. **Desde la pantalla de categorías**, haz clic en "✨ Categoría Personalizada"
2. Escribe el tema que quieras (ej: "Dinosaurios", "Comida rápida")
3. Haz clic en "Generar"
4. Revisa las 30 palabras generadas en el preview
5. Haz clic en "Usar Categoría" para jugar
6. (Opcional) Haz clic en "Regenerar" si quieres otras palabras del mismo tema

### Seguridad

- ✅ No almacenamos tus datos
- ✅ La API key nunca se expone en el cliente
- ✅ Usa Vercel Functions como proxy seguro
- ✅ Todo funciona desde tu localStorage

## Stack Tecnológico 🛠️

- **React** - Librería de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS** - Estilos con utilidades
- **Framer Motion** - Animaciones suaves
- **PWA** - Instalable en móviles

## Características Futuras 🔮

- [ ] Modo multijugador en línea
- [ ] Agregar más categorías
- [ ] Efectos de sonido mejorados
- [ ] Leaderboards
- [ ] Compartir partidas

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
