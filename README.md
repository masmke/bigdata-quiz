# BigData Quiz

Aplicación de escritorio para estudiar preguntas de examen de Big Data con **repetición espaciada**.  
Stack: Electron 29 · React 18 · Vite 5 · CSS Modules · electron-store

---

## Inicio rápido

```bash
cd bigdata-quiz
npm install
npm run dev          # abre la app en Electron con hot-reload
```

## Build — generar instalador

```bash
npm run build        # genera /release/BigData Quiz Setup.exe (Windows) o .dmg (Mac)
```

---

## Estructura del proyecto

```
bigdata-quiz/
├── electron/
│   ├── main.js         # proceso principal Electron (ventana, IPC, electron-store)
│   └── preload.js      # bridge seguro: expone electronAPI al renderer
├── src/
│   ├── App.jsx         # estado global, modos de estudio, lógica de navegación
│   ├── App.module.css
│   ├── main.jsx        # punto de entrada React
│   ├── components/
│   │   ├── QuizCard      # tarjeta de pregunta + atajos de teclado
│   │   ├── AnswerBox     # renderizado de respuesta con detección de código SQL/DAX
│   │   ├── ScorePanel    # estadísticas en tiempo real
│   │   ├── FinishScreen  # pantalla de resumen + lista de falladas
│   │   └── TopicFilter   # selector de tema
│   ├── data/
│   │   └── questions.js  # 38 preguntas · 5 temas · hints + respuestas completas
│   ├── hooks/
│   │   └── useProgress.js # persistencia con electron-store (fallback localStorage)
│   └── styles/
│       └── global.css    # variables CSS, reset, tipografía base
├── package.json
├── vite.config.js
└── README.md
```

---

## Funcionalidades

### Modos de estudio
| Modo | Descripción |
|---|---|
| Secuencial | Preguntas en orden (1→38) |
| Aleatorio | Barajadas al iniciar |
| Solo falladas | Solo las marcadas como ✗ o ~ (repetición espaciada) |

### Atajos de teclado
| Tecla | Acción |
|---|---|
| `Espacio` | Ver respuesta |
| `H` | Toggle pista |
| `1` | No lo sabía (rojo) |
| `2` | Parcialmente (naranja) |
| `3` | Lo sabía bien (verde) |
| `→` | Siguiente pregunta |
| `←` | Pregunta anterior |

### Renderizado de código
Las respuestas que contienen SQL (`SELECT`, `FROM`, `WHERE`, `GROUP BY`...) o DAX (`CALCULATE`, `SUMX`, `DIVIDE`, `VAR`...) se renderizan automáticamente en bloque monospace con fondo oscuro.

### Persistencia
El progreso se guarda automáticamente en disco con `electron-store`. Al reabrir la app, el estado anterior se restaura. El modo "Solo falladas" lee del progreso persistido.

---

## Actualizar las preguntas desde NotebookLM

1. Abre tu notebook en [notebooklm.google.com](https://notebooklm.google.com)
2. Haz estas consultas en el chat:
   - *"Dame el listado completo de todas las preguntas del PDF, enumeradas"*
   - *"Dame las respuestas detalladas de las preguntas 1 a 20"*
   - *"Dame las respuestas detalladas de las preguntas 21 a 38"*
   - *"¿A qué tema pertenece cada pregunta? Agrúpalas por bloques temáticos"*
3. Edita `src/data/questions.js` con el contenido real:

```js
export const TOPICS = ['Tema A', 'Tema B', ...]

export const QUESTIONS = [
  {
    t: 0,           // índice del tema
    q: 'Texto de la pregunta',
    hint: 'Pista corta de 1 frase que active la memoria',
    a: 'Respuesta completa. Puede incluir código SQL/DAX directamente.',
  },
  // ...
]
```

4. Guarda el archivo — Vite hot-reloads automáticamente en modo dev.

---

## Temas incluidos (preguntas de ejemplo)

| # | Tema | Preguntas |
|---|---|---|
| 0 | Fundamentos del Big Data | 1–8 |
| 1 | Almacenamiento distribuido | 9–16 |
| 2 | Procesamiento: MapReduce y Spark | 17–24 |
| 3 | Ecosistema y herramientas | 25–32 |
| 4 | Análisis, SQL y Power BI / DAX | 33–38 |
