# tailwind-portafolio

Plantilla para construir tu **portafolio personal** con HTML y **Tailwind CSS v4**.

---

## 1. Qué es este proyecto

Es una **base vacía** para que construyas tu portafolio aprendiendo Tailwind CSS v4.

- **Tú escribes** todo el HTML del portafolio y sus clases.
- **El proyecto ya trae listo** el tema (colores, fuentes, radios, sombras) y el modo oscuro.

`index.html` solo tiene la estructura mínima y comentarios guía que te dicen qué construir en cada sección.

---

## 2. Qué necesitas

- [Visual Studio Code](https://code.visualstudio.com/) (VS Code).
- La extensión **Live Server** (de Ritwick Dey). Es obligatoria.
- Recomendada: la extensión **Tailwind CSS IntelliSense**, que te sugiere clases mientras escribes.
- **Conexión a internet**: Tailwind se carga desde la web (un CDN).

> No necesitas instalar Node ni npm. No hay nada que compilar.

---

## 3. Instalar Live Server paso a paso

1. Abre VS Code.
2. Abre el panel de extensiones con **Ctrl + Shift + X** (Windows/Linux) o **Cmd + Shift + X** (Mac).
3. En el buscador escribe **Live Server**.
4. Elige la de **Ritwick Dey** y pulsa **Install**.
5. Comprueba que en la barra inferior de VS Code aparece el botón **Go Live**.

> Al abrir la carpeta del proyecto, VS Code te ofrecerá instalar las extensiones recomendadas (Live Server y Tailwind CSS IntelliSense). Acepta y se instalan solas.

---

## 4. Obtener el proyecto

**Opción A: con git**

```bash
git clone https://github.com/ilemarandrade/landing-page-template-tailwind.git
```

**Opción B: descargando el ZIP**

Descarga el ZIP del repositorio y descomprímelo en una carpeta de tu computadora.

Después, en VS Code: **File → Open Folder** (Archivo → Abrir carpeta) y elige la carpeta del proyecto (la que contiene `index.html`).

---

## 5. Abrir el proyecto

Tienes dos formas:

- Clic derecho en `index.html` → **Open with Live Server**.
- O pulsa el botón **Go Live** de la barra inferior.

Se abrirá el navegador con tu página. Cada vez que guardes un archivo, la página se recarga sola.

> ⚠️ **Importante:** abrir `index.html` con doble clic **NO carga el tema**. El tema se lee con `fetch`, y el navegador bloquea `fetch` cuando la página se abre como archivo (`file://`) en lugar de desde un servidor como Live Server.

Al principio **la página se verá en blanco**. Es normal: el portafolio lo escribes tú.

---

## 6. Qué hace cada archivo

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Aquí escribes tu portafolio: la estructura (HTML) y las clases de Tailwind. |
| `tema/tema.css` | Tu tema: colores, fuentes, radios, sombras, breakpoints y animaciones. |
| `tema/tema.js` | Carga el tema, se lo entrega a Tailwind y evita el parpadeo al cargar. **No se toca.** |
| `js/main.js` | El modo oscuro. Necesita un `<button id="boton-tema">` en tu header. |
| `.vscode/extensions.json` | Hace que VS Code te recomiende las extensiones necesarias. |
| `.gitignore` | Archivos que git debe ignorar. |

---

## 7. Cómo funciona

1. El **CDN de Tailwind** (el primer `<script>` de `index.html`) lee las clases que escribes en el HTML y genera el CSS de esas clases.
2. **`tema/tema.js`** lee tu archivo `tema/tema.css` y lo mete en la página dentro de un `<style type="text/tailwindcss">`.
3. El CDN detecta ese `<style>`, aprende tus tokens y genera clases nuevas con ellos (por ejemplo `bg-brand-500`).

```
tema.css  →  tema.js  →  <style type="text/tailwindcss">  →  CDN  →  clases
```

---

## 8. Cómo funciona `@theme`

En `tema/tema.css`, dentro de `@theme`, cada variable crea clases según su **prefijo** (namespace):

| Namespace | Variable de ejemplo | Clases que genera |
| --- | --- | --- |
| `--color-*` | `--color-brand-500` | `bg-brand-500`, `text-brand-500`, `border-brand-500`... |
| `--font-*` | `--font-display` | `font-display` |
| `--radius-*` | `--radius-card` | `rounded-card` |
| `--shadow-*` | `--shadow-soft` | `shadow-soft` |
| `--breakpoint-*` | `--breakpoint-xs` | la variante `xs:` (por ejemplo `xs:flex`) |
| `--animate-*` | `--animate-wiggle` | `animate-wiggle` |

### Ejercicio guiado para empezar

1. En `index.html`, reemplaza el comentario del HERO por:

   ```html
   <h1 class="text-brand-500 font-display">Hola, soy [tu nombre]</h1>
   ```

2. Guarda y mira el título en azul.
3. Abre `tema/tema.css` y cambia el valor de `--color-brand-500`, por ejemplo a `#e11d48`.
4. Guarda y mira cómo el título cambia de color. ¡Así funciona tu tema!

---

## 9. Cómo trabajar

- Sigue los comentarios de `index.html` **de arriba abajo**, reemplazando cada uno por tu HTML.
- **Primero la estructura** (las etiquetas y el contenido), **luego las clases**.
- Cuando repitas un mismo valor (un color, un radio, una sombra), **crea un token nuevo** en `tema/tema.css` y usa la clase que genera.

---

## 10. Problemas comunes

| Problema | Causa probable y solución |
| --- | --- |
| La página no toma mis colores o fuentes | Abriste el HTML con doble clic en vez de Live Server, o hay un error de sintaxis en `tema.css`. Abre la consola del navegador (F12) y revisa los mensajes. |
| Ninguna clase funciona | No tienes internet, o falta el `<script>` del CDN en el `<head>`. |
| Una clase concreta no funciona | Está mal escrita, o la armaste con template strings como `` bg-${color}-500 ``. Tailwind necesita ver la clase completa escrita en el HTML. |
| El modo oscuro no cambia | Falta el `<button id="boton-tema">`, falta el `@custom-variant dark` en `tema.css`, o `js/main.js` no está enlazado al final del `<body>`. |
| La página tarda un instante en aparecer | Es normal: `tema.js` la oculta hasta que el tema está listo, para evitar el parpadeo. Si no aparece nunca, revisa la consola (F12): a los 3 segundos se muestra igual. |
| No aparece "Go Live" | Reinstala la extensión Live Server y reinicia VS Code. |

---

## 11. Limitación importante

El CDN y el cargador del tema son para **aprender y prototipar**, no para producción.

Más adelante, el mismo `tema.css` te sirve con el CLI de Tailwind o con Vite: solo hay que agregar `@import "tailwindcss";` al inicio del archivo.

---

## 12. Checklist de avance

- [ ] Entorno listo (VS Code + Live Server, la página abre con Go Live)
- [ ] 1. Header
- [ ] 2. Hero "Aprendiendo Tailwind"
- [ ] 3. "Creando cards"
- [ ] 4. "Estados e interacción"
- [ ] 5. "Layout responsive"
- [ ] 6. "Modo claro y oscuro"
- [ ] 7. "Mi sistema de diseño"
- [ ] 8. "Lo que estoy practicando"
- [ ] 9. "Contacto"
- [ ] 10. Footer
- [ ] Tema personalizado (mis colores, fuentes y radios en `tema.css`)
- [ ] Modo oscuro funcionando
