# sdariza.github.io

Sitio de perfil personal de Sebastian David Ariza Coll, publicado con GitHub Pages en **https://sdariza.github.io**.

Es un sitio estático (HTML + CSS + JS, sin paso de build), con modo claro/oscuro y versión en inglés/español.

## Estructura

```
index.html            # contenido del perfil (inglés por defecto)
assets/css/style.css  # estilos y tema claro/oscuro
assets/js/main.js     # traducciones ES, efecto de escritura, toggles
assets/img/favicon.svg
.nojekyll             # GitHub Pages sirve los archivos tal cual, sin Jekyll
```

## Editar contenido

- Textos en inglés: directamente en `index.html`.
- Textos en español: diccionario `ES` en `assets/js/main.js` (mismas claves `data-i18n`).
- Frases animadas del encabezado: objeto `TYPED` en `assets/js/main.js`.

## Ver localmente

```bash
python3 -m http.server 8000
```

Luego abrir http://localhost:8000.

## Publicar

1. Crear en GitHub un repositorio **público** llamado exactamente `sdariza.github.io` (vacío, sin README).
2. Subir este repo:

   ```bash
   git push -u origin main
   ```

3. En GitHub → *Settings → Pages*, verificar que la fuente sea **Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. En uno o dos minutos el sitio queda en https://sdariza.github.io.
