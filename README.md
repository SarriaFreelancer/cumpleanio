# 🎂 Feliz Cumpleaños, Karen ❤️

Página web romántica de cumpleaños — lista para GitHub Pages.

---

## 🚀 Cómo publicar en GitHub Pages

1. Crea un repositorio en GitHub (ej. `amor-karen`).
2. Sube todos los archivos tal como están (mantén la estructura de carpetas).
3. Ve a **Settings → Pages**.
4. En *Branch*, selecciona `main` (o `master`) y carpeta `/ (root)`.
5. Haz clic en **Save**.
6. Tu enlace quedará así: `https://TU-USUARIO.github.io/amor-karen/`

---

## 🎵 Cómo agregar la canción

1. Crea la carpeta `music/` en la raíz del proyecto.
2. Coloca tu archivo de audio ahí (ej. `tu-cancion.mp3`).
3. En `index.html`, dentro del `<audio id="audio">`, descomenta y ajusta:
   ```html
   <source src="music/tu-cancion.mp3" type="audio/mpeg">
   ```
4. El título de la canción se detecta automáticamente del nombre del archivo.

> **Nota sobre derechos de autor:** usa una canción libre de derechos o de tu propia colección.

---

## 💌 Cómo agregar la carta

En `index.html`, reemplaza el marcador `{{CARTA}}` con el texto de tu carta romántica.  
Puedes usar saltos de línea normales; el estilo ya lo formatea con bella tipografía.

---

## 📂 Estructura del proyecto

```
amor/
├── index.html          ← Página principal
├── css/
│   └── style.css       ← Estilos (glassmorphism, animaciones, responsive)
├── js/
│   └── app.js          ← Partículas, corazones flotantes, reproductor
├── music/              ← (crear) coloca aquí tu canción .mp3
└── README.md
```

---

*Hecho con ❤️ para Karen*
