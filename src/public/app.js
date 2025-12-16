// Para probar local con node server.js
// const API_URL = '/api/tareas';

// Para usar la API en Render:
const API_URL = 'https://project-tareas.onrender.com/api/tareas';

const lista = document.getElementById('lista-tareas');
const input = document.getElementById('input-tarea');
const btn = document.getElementById('btn-agregar');

function agregarTareaAlDOM(tarea) {
  const li = document.createElement('li');
  li.textContent = tarea.titulo;
  lista.appendChild(li);
}

async function cargarTareas() {
  try {
    const res = await fetch(API_URL);
    const datos = await res.json();
    lista.innerHTML = '';
    datos.forEach(agregarTareaAlDOM);
  } catch (error) {
    console.error('Error cargando tareas', error);
  }
}

btn.addEventListener('click', async () => {
  const titulo = input.value.trim();
  if (!titulo) return;

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo }),
    });

    const nueva = await res.json();
    agregarTareaAlDOM(nueva);
    input.value = '';
  } catch (error) {
    console.error('Error creando tarea', error);
  }
});

window.addEventListener('DOMContentLoaded', cargarTareas);
