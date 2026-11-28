# Nico Sterling, Blue Room

Web del artista virtual Nico Sterling: el disco Blue Room con reproductor, letras en inglés y español, karaoke, la historia de cada canción y una página sobre Nico.

## Qué hay en cada carpeta

- `index.html`: la página.
- `css/style.css`: los colores y el diseño.
- `js/songs.js`: **lo que vas a editar**: letras, traducciones, historias, la bio y los tiempos del karaoke.
- `js/app.js`: el funcionamiento (reproductor, karaoke...). No hace falta tocarlo.
- `images/`: `cover.jpg` (portada del disco) y `nico.jpg` (foto de la sección "Sobre Nico").
- `audio/`: aquí van las canciones.

## 1. Añadir las canciones

Descárgalas de Suno y ponlas en la carpeta `audio` con estos nombres exactos:

- `all-for-show.mp3`
- `who-even-am-i.mp3`
- `blue-room.mp3`

**¿MP3 o WAV?** Funcionan las dos. Si quieres WAV, cambia la extensión en `js/songs.js` (por ejemplo, `audio: "audio/blue-room.wav"`).
Te recomiendo MP3: un WAV de 3 minutos pesa unos 35 o 40 MB y un MP3 unos 8 MB. En el móvil con datos el WAV tarda mucho más en empezar a sonar y gasta muchos más datos, y la diferencia de calidad casi no se nota en el móvil o en auriculares normales. GitHub acepta archivos de hasta 100 MB, así que los WAV caben si aun así los prefieres.

## 2. Publicarla en GitHub Pages

1. En GitHub, crea un repositorio nuevo (por ejemplo, `nico-sterling`) y márcalo como público.
2. Pulsa **Add file → Upload files** y arrastra todo el contenido de esta carpeta (`index.html` y las carpetas `css`, `js`, `images` y `audio`). Pulsa **Commit changes**.
3. Ve a **Settings → Pages**. En **Branch** elige `main` y la carpeta `/ (root)`, y pulsa **Save**.
4. En uno o dos minutos la web estará en `https://TU-USUARIO.github.io/nico-sterling/`.

## 3. Activar el karaoke

La letra se ilumina línea a línea cuando sabe en qué segundo empieza cada una. Para marcarlo sin hacerlo a mano:

1. Abre tu web con `?sincronizar` al final: `https://TU-USUARIO.github.io/nico-sterling/?sincronizar`
2. Elige la canción en el disco y dale al play.
3. Pulsa **Marcar** (o la barra espaciadora) justo cuando empiece cada línea. Si te equivocas, **Deshacer**.
4. Cuando acabes, pulsa **Copiar tiempos**. Copia una línea como esta: `"blue-room": [12.4, 16.1, ...],`
5. Abre `js/songs.js`, busca `TIMINGS` al final y sustituye la línea de esa canción por la que copiaste. Sube el archivo otra vez a GitHub.

Haz lo mismo con cada canción. Mientras una canción no tenga tiempos, su letra se ve normal, sin iluminar.

## 4. Cambiar letras, historias o añadir canciones

Todo está en `js/songs.js`:

- Cada línea es `L("inglés", "español")`.
- Si en Suno cambiaste alguna palabra, cámbiala aquí también. Si añades o quitas líneas, vuelve a sincronizar esa canción.
- Para una canción nueva, copia el bloque de una que ya exista dentro de `SONGS`, cambia el `id`, el título, el audio, la duración y la letra, y añade su línea en `TIMINGS`.
- Si algún día quieres anunciar una canción que aún no ha salido, escribe su nombre en `comingSoon` (dentro de `ALBUM`) y aparecerá en el disco como "Próximamente".

## Notas

- El telón se abre solo la primera vez que alguien entra en cada visita, y la lluvia de la portada se desactiva si el móvil tiene activado "reducir movimiento".
- La web recuerda el idioma elegido para la letra y la última canción que sonó.
- En el móvil, los controles de la pantalla de bloqueo también funcionan (play, pausa, siguiente).
