// Lógica de la página: modo claro y oscuro.
// Funciona con un <button id="boton-tema"> que tú creas en el <header> de index.html.

// Nombre con el que guardamos la preferencia en el navegador.
// tema/tema.js lee esta misma clave al cargar para aplicar el modo sin parpadeo.
const CLAVE_TEMA = 'tema';

// La etiqueta <html>: ahí ponemos o quitamos la clase "dark".
const raiz = document.documentElement;

// Devuelve true si el modo oscuro está activo ahora mismo.
function estaOscuro() {
  return raiz.classList.contains('dark');
}

// Lee la preferencia guardada ("oscuro", "claro" o null si no hay nada).
function leerPreferencia() {
  // try/catch: en algunos navegadores (modo privado) localStorage puede fallar.
  try {
    return localStorage.getItem(CLAVE_TEMA);
  } catch {
    return null;
  }
}

// Guarda la preferencia para recordarla la próxima vez que se abra la página.
function guardarPreferencia(oscuro) {
  try {
    localStorage.setItem(CLAVE_TEMA, oscuro ? 'oscuro' : 'claro');
  } catch {
    // Si no se puede guardar, no pasa nada: el modo cambia igual, solo no se recuerda.
  }
}

// Actualiza el texto accesible del botón para lectores de pantalla.
function actualizarBoton(boton) {
  // Si no hay botón todavía, no hay nada que actualizar.
  if (!boton) return;
  const oscuro = estaOscuro();
  // aria-pressed indica si el botón está "activado" (modo oscuro encendido).
  boton.setAttribute('aria-pressed', String(oscuro));
  // aria-label describe lo que hará el botón al pulsarlo.
  boton.setAttribute('aria-label', oscuro ? 'Activar modo claro' : 'Activar modo oscuro');
}

// Activa o desactiva el modo oscuro.
function aplicarTema(oscuro, boton) {
  // toggle con segundo argumento: agrega la clase si es true, la quita si es false.
  raiz.classList.toggle('dark', oscuro);
  actualizarBoton(boton);
}

// Busca el botón en la página (puede no existir todavía).
const botonTema = document.getElementById('boton-tema');

// Al cargar: aplica el modo guardado (tema.js ya lo hizo; aquí sincronizamos el botón).
aplicarTema(leerPreferencia() === 'oscuro', botonTema);

if (botonTema) {
  // Al pulsar el botón: invierte el modo actual y lo guarda.
  botonTema.addEventListener('click', () => {
    const oscuro = !estaOscuro();
    aplicarTema(oscuro, botonTema);
    guardarPreferencia(oscuro);
  });
} else {
  // Si el botón no existe, avisamos con amabilidad en la consola (sin romper nada).
  console.info(
    'Modo oscuro: todavía no hay un botón con id="boton-tema". ' +
      'Crea un <button id="boton-tema"> dentro del <header> de index.html para activarlo.'
  );
}
