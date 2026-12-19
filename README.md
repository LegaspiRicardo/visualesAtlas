# Animated Background Gallery

Una galería interactiva de fondos animados desarrollada con **React y TypeScript**. El proyecto reúne diferentes efectos visuales en una sola interfaz, permitiendo explorar, visualizar y comparar distintas animaciones de fondo en tiempo real.

## ✨ Características

- **Galería de fondos animados:** diferentes efectos visuales integrados en una misma aplicación.
- **Navegación interactiva:** cambia entre fondos mediante el teclado.
- **Renderizado dinámico:** únicamente se monta el fondo seleccionado, evitando mantener animaciones innecesarias ejecutándose en segundo plano.
- **Identidad visual:** cada fondo puede tener su propia configuración de colores y apariencia.
- **Imagen central:** elemento visual que permanece visible mientras se exploran los diferentes fondos.
- **Componentes independientes:** cada efecto está separado en su propio componente para facilitar su configuración y mantenimiento.

## 🎨 Fondos disponibles

Actualmente, la galería incluye seis fondos:

| N.º | Fondo | Descripción |
|---|---|---|
| 01 | Line Waves | Ondas y líneas animadas con efectos de iluminación. |
| 02 | Topography | Patrones inspirados en mapas topográficos. |
| 03 | Lightfall | Efectos de luz y haces luminosos. |
| 04 | PixelSnow | Efecto visual de partículas de nieve pixeladas. |
| 05 | SlicedWaves | Ondas fragmentadas en bandas animadas. |
| 06 | Plasma | Efecto de plasma volumétrico generado mediante shaders WebGL. |

## 🎮 Controles

La navegación se realiza mediante el teclado:

| Tecla | Acción |
|---|---|
| `1` - `6` | Seleccionar un fondo directamente. |
| `→` | Siguiente fondo. |
| `←` | Fondo anterior. |

## 🛠️ Tecnologías

- React
- TypeScript
- Tailwind CSS
- CSS
- WebGL y GLSL para efectos gráficos que lo requieren.

## 📁 Estructura del proyecto

```text
src/
├── component/
│   ├── LineWaves.tsx
│   ├── Topography.tsx
│   ├── Lightfall.tsx
│   ├── PixelSnow.tsx
│   ├── SlicedWaves.tsx
│   └── Plasma.tsx
│
└── BackgroundGallery.tsx

public/
└── LOGOATLAS.png
```

*La estructura representa los componentes identificados en la implementación actual.*

## ⚡ Rendimiento

La galería utiliza renderizado condicional para montar exclusivamente el fondo seleccionado.

Esto permite:

- Evitar que varios fondos animados se ejecuten simultáneamente.
- Reducir el trabajo innecesario de CPU y GPU.
- Liberar los recursos de los componentes anteriores al cambiar de fondo.
- Mantener una experiencia de navegación más fluida.

## 🚀 Instalación y ejecución

Clona el repositorio:

```bash
git clone <REPOSITORY_URL>
```

Accede al proyecto:

```bash
cd <PROJECT_FOLDER>
```

Instala las dependencias:

```bash
npm install
```

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Los comandos disponibles para producción dependen de los scripts definidos en `package.json`.

## ➕ Agregar un nuevo fondo

1. Crea el componente del nuevo efecto dentro de `src/component/`.
2. Importa el componente en `BackgroundGallery.tsx`.
3. Agrega su nombre y número al arreglo `backgrounds`.
4. Incorpora un nuevo `case` en `ActiveBackground`.
5. Configura sus propiedades visuales y el color de fondo correspondiente.

De esta manera, cada fondo conserva su propia configuración sin afectar a los demás.

---

**Proyecto en desarrollo.**

Una colección de experiencias visuales animadas, diseñada para explorar diferentes estilos, efectos y posibilidades gráficas desde una misma interfaz.