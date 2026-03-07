# Contribuir a El Impostor 🤝

¡Gracias por querer contribuir! Aquí te mostramos cómo hacerlo.

## Tipos de Contribuciones

### 🐛 Reportar Bugs

1. Ir a Issues
2. Click en "New Issue"
3. Describir el problema detalladamente
4. Incluir:
   - Dispositivo (móvil, PC)
   - Navegador
   - Pasos para reproducir
   - Captura de pantalla

### 🎯 Sugerir Mejoras

1. Ir a Issues
2. Click en "New Issue"
3. Describir la mejora
4. Explicar por qué sería útil

### ➕ Agregar Palabras

Las palabras más solicitadas:

**Celebridades:** Fernando Botero, Diego Maradona, Lionel Messi, etc.

**Películas clásicas:** Casablanca, Psicosis, Ciudadano Kane, etc.

**Comida típica:** Locro, Choripane, Milanesa napolitana, etc.

Editar `src/data/categories.ts`:

```typescript
// Encontrar la categoría
{
  id: "musica",
  name: "Música",
  words: [
    "piano",
    // ... agregar aqui
    "nueva palabra"
  ]
}
```

### ✨ Nuevas Categorías

Crear categoría con 100+ palabras:

```typescript
{
  id: "nueva-categoria",
  name: "Nueva Categoría",
  words: [
    "palabra1",
    "palabra2",
    // ... 100+ palabras
  ]
}
```

Actualizar emoji si existe en `CategoryCard.tsx`

### 🎨 Mejorar Diseño

1. Editar CSS en `src/index.css`
2. O componentes en `src/components/`
3. Probar en móvil

### 🔧 Arreglar Bugs

1. Fork el repositorio
2. `git checkout -b fix/nombre-del-bug`
3. Haz los cambios
4. Prueba localmente: `npm run dev`
5. Commit: `git commit -m "Fix: descripción"`
6. Push: `git push origin fix/nombre-del-bug`
7. Pull Request

## Proceso de Pull Request

### 1. Preparar
```bash
# Clonar tu fork
git clone https://github.com/TU-USUARIO/impostor-app.git
cd impostor-app

# Crear rama
git checkout -b feature/algo-nuevo

# Instalar dependencias
npm install
```

### 2. Hacer cambios
```bash
# Editar archivos
# Probar en desarrollo
npm run dev
```

### 3. Enviar
```bash
# Agregar cambios
git add .

# Commit con mensaje descriptivo
git commit -m "Add: nueva funcionalidad"

# Push
git push origin feature/algo-nuevo
```

### 4. Pull Request en GitHub
1. Ir a Pull Requests
2. New Pull Request
3. Branch: `feature/algo-nuevo`
4. Describir cambios
5. Submit

## Estándares de Código 📝

### TypeScript
- Usar tipos explícitos donde sea posible
- Evitar `any`
- Interfaces claras

```typescript
interface GamePlayer {
  id: number;
  role: 'normal' | 'impostor';
}
```

### React Components
- Usar functional components
- Props con interfaz
- Comentarios para lógica compleja

```typescript
interface MyComponentProps {
  title: string;
  onSubmit: () => void;
}

const MyComponent: React.FC<MyComponentProps> = ({ title, onSubmit }) => {
  return <div>{title}</div>;
};
```

### CSS/Tailwind
- Usar utilidades Tailwind
- Custom CSS solo cuando sea necesario
- Mobile-first

## Testing Local 🧪

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build
npm run build

# Preview build
npm run preview
```

## Guidelines 👥

1. **Respeto:** Comunidad acogedora
2. **Claridad:** Código legible
3. **Documentación:** Comentar código complejo
4. **Testing:** Probar cambios localmente
5. **Performance:** No agregar librerías pesadas

## Preguntas Comunes ❓

**¿Puedo cambiar el nombre del juego?**
No, es parte de la identidad del proyecto.

**¿Puedo agregar publicidad?**
No, queremos mantenerlo libre de anuncios.

**¿Puedo crear una versión en otro idioma?**
Sí, crea un fork del proyecto.

## Reconocimiento 🏆

Los contribuidores significativos aparecerán en:
- README.md
- Página de créditos (próximamente)

---

¡Gracias por contribuir a El Impostor! 🎮✨
