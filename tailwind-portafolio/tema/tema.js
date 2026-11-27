// No necesitas editar este archivo.
// Lee tema/tema.css y se lo entrega al CDN de Tailwind para que genere tus clases.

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
  });
