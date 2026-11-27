// No necesitas editar este archivo.
// Lee tema/tema.css y se lo entrega al CDN de Tailwind para que genere tus clases.
// Además evita el parpadeo: oculta la página hasta que el tema está listo.

// Todo va dentro de una función para que sus variables no choquen con las de js/main.js.
(() => {
  // La etiqueta <html> de la página.
  const raiz = document.documentElement;

  // Aplica el modo oscuro guardado ANTES de que se vea la página.
  // (La clave "tema" es la misma que usa js/main.js para guardarlo.)
  try {
    raiz.classList.toggle('dark', localStorage.getItem('tema') === 'oscuro');
  } catch {
    // Si localStorage no está disponible, la página empieza en modo claro.
  }

  // Oculta la página mientras se carga el tema, para no ver los colores "a medias".
  raiz.style.visibility = 'hidden';

  // Vuelve a mostrar la página. Espera dos cuadros de animación para que
  // el CDN termine de generar las clases con tu tema antes de pintar.
  function mostrarPagina() {
    requestAnimationFrame(() => requestAnimationFrame(() => (raiz.style.visibility = '')));
  }

  // Por seguridad: si algo tarda demasiado, mostramos la página igual a los 3 segundos.
  setTimeout(mostrarPagina, 3000);

  // Calcula la ruta de tema.css a partir de la ubicación de este script,
  // así funciona sin importar desde qué carpeta se cargue.
  const rutaTema = new URL('tema.css', document.currentScript.src);

  // Pide el archivo tema.css (por eso hace falta Live Server: fetch no funciona con doble clic).
  fetch(rutaTema)
    // Si el servidor responde con un error (por ejemplo 404), lo convertimos en un fallo.
    .then((respuesta) => {
      if (!respuesta.ok) throw new Error(`No se encontró ${rutaTema} (${respuesta.status})`);
      // Si todo salió bien, leemos el contenido del archivo como texto.
      return respuesta.text();
    })
    // Con el texto del tema en la mano...
    .then((css) => {
      // ...creamos una etiqueta <style> vacía.
      const estilo = document.createElement('style');
      // El tipo "text/tailwindcss" le indica al CDN que este CSS es para Tailwind.
      estilo.type = 'text/tailwindcss';
      // Ponemos dentro el contenido de tema.css.
      estilo.textContent = css;
      // Y la agregamos al <head>; el CDN la detecta y aplica tu tema.
      document.head.appendChild(estilo);
    })
    // Si algo falló, mostramos un mensaje en la consola del navegador.
    .catch((error) => {
      console.error(
        'No se pudo cargar el tema (tema/tema.css). ' +
          '¿Abriste la página con doble clic? Ábrela con Live Server: ' +
          'clic derecho en index.html → "Open with Live Server".',
        error
      );
    })
    // Pase lo que pase (con tema o sin él), volvemos a mostrar la página.
    .finally(mostrarPagina);
})();
