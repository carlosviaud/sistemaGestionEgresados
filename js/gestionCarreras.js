//en desarrollo pero script debe validar, crear, muestrar, editar y elimina carreras
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-carrera");
  const tablaBody = document.getElementById("tabla-carreras-body");

  // mostrar carreras dinámicas
  function mostrarCarreras() {
    // obtener lista de carreras guardadas
    const lista = JSON.parse(localStorage.getItem("carreras")) || [];

    //eliminar filas dinámicas previas (mantener ejemplos iniciales)
    const ejemplos = tablaBody.querySelectorAll("tr[data-dinamico]");
    ejemplos.forEach(e => e.remove());

    // insertar filas dinámicas
    lista.forEach((carrera, index) => {
      const fila = document.createElement("tr");
      fila.setAttribute("data-dinamico", "true");
      fila.innerHTML = `
        <td>${carrera.nombre}</td>
        <td>${carrera.nivel}</td>
        <td>${carrera.escuela}</td>
        <td>
          <button class="btn-editar" data-index="${index}">editar</button>
          <button class="btn-eliminar" data-index="${index}">eliminar</button>
        </td>
      `;
      tablaBody.appendChild(fila);
    });
  }

  //validar carrera
  function validarCarrera(carrera) {
    let mensajes = [];
    if (!carrera.nombre) mensajes.push("el nombre de la carrera es obligatorio.");
    if (!carrera.nivel) mensajes.push("el nivel académico es obligatorio.");
    if (!carrera.escuela) mensajes.push("la escuela es obligatoria.");
    return mensajes;
  }

  // GARDSAR CARRERA
  function guardarCarrera(carrera) {
    let lista = JSON.parse(localStorage.getItem("carreras")) || [];
    lista.push(carrera);
    localStorage.setItem("carreras", JSON.stringify(lista));
  }

  // eliminar carrera
  function eliminarCarrera(index) {
    let lista = JSON.parse(localStorage.getItem("carreras")) || [];
    Swal.fire({
      title: "¿eliminar carrera?",
      text: "esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "sí, eliminar",
      cancelButtonText: "cancelar"
    }).then((result) => {
      if (result.isConfirmed) {
        lista.splice(index, 1);
        localStorage.setItem("carreras", JSON.stringify(lista));
        mostrarCarreras();
        Swal.fire("eliminado", "la carrera ha sido eliminada.", "success");
      }
    });
  }

  // editar carrera
  function editarCarrera(index) {
    let lista = JSON.parse(localStorage.getItem("carreras")) || [];
    const carrera = lista[index];

    Swal.fire({
      title: "editar carrera",
      html: `
        <input id="edit-nombre" class="swal2-input" placeholder="nombre" value="${carrera.nombre}">
        <input id="edit-nivel" class="swal2-input" placeholder="nivel" value="${carrera.nivel}">
        <input id="edit-escuela" class="swal2-input" placeholder="escuela" value="${carrera.escuela}">
        <input id="edit-duracion" class="swal2-input" placeholder="duración" value="${carrera.duracion || ""}">
        <input id="edit-modalidad" class="swal2-input" placeholder="modalidad" value="${carrera.modalidad || ""}">
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "guardar cambios",
      cancelButtonText: "cancelar",
      preConfirm: () => {
        return {
          nombre: document.getElementById("edit-nombre").value,
          nivel: document.getElementById("edit-nivel").value,
          escuela: document.getElementById("edit-escuela").value,
          duracion: document.getElementById("edit-duracion").value,
          modalidad: document.getElementById("edit-modalidad").value
        };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        lista[index] = { ...carrera, ...result.value };
        localStorage.setItem("carreras", JSON.stringify(lista));
        mostrarCarreras();
        Swal.fire("actualizado", "la carrera ha sido editada correctamente.", "success");
      }
    });
  }

  //submit formulario
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const carrera = {
      nombre: document.getElementById("nombre").value.trim(),
      nivel: document.getElementById("nivel").value.trim(),
      escuela: document.getElementById("escuela").value.trim(),
      duracion: document.getElementById("duracion").value.trim(),
      modalidad: document.getElementById("modalidad").value.trim()
    };

    const errores = validarCarrera(carrera);

    if (errores.length > 0) {
      Swal.fire({
        title: "campos inválidos",
        html: errores.join("<br>"),
        icon: "error",
        confirmButtonText: "entendido"
      });
    } else {
      guardarCarrera(carrera);
      form.reset();
      mostrarCarreras();
      Swal.fire({
        title: "registro exitoso",
        text: "la carrera ha sido registrada correctamente.",
        icon: "success",
        confirmButtonText: "aceptar"
      });
    }
  });

  // delegar editar o eliminar
  tablaBody.addEventListener("click", (event) => {
    if (event.target.classList.contains("btn-eliminar")) {
      const index = event.target.getAttribute("data-index");
      eliminarCarrera(index);
    }
    if (event.target.classList.contains("btn-editar")) {
      const index = event.target.getAttribute("data-index");
      editarCarrera(index);
    }
  });

  //mostrar carreras
  mostrarCarreras();
});
