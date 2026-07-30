// script muestra, edita y elimina egresados almacenados en LS
document.addEventListener("DOMContentLoaded", () => {
  const tablaBody = document.querySelector(".tabla-egresados tbody");

  // MOSTRAR EGRESADOS EN LA TABLA
  function mostrarEgresados() {
    tablaBody.innerHTML = ""; // limpiar tabla
    const lista = JSON.parse(localStorage.getItem("egresados")) || [];

    lista.forEach((egresado, index) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${egresado.id}</td>
        <td>${egresado.nombre}</td>
        <td>${egresado.correo}</td>
        <td>${egresado.carrera || "-"}</td>
        <td>${egresado.graduacion || "-"}</td>
        <td>${egresado.posicion || "-"}</td>
        <td>
          <button class="btn-editar" data-index="${index}">Editar</button>
          <button class="btn-eliminar" data-index="${index}">Eliminar</button>
        </td>
      `;
      tablaBody.appendChild(fila);
    });
  }


  // ELIMINAR EGRESADO
  function eliminarEgresado(index) {
    let lista = JSON.parse(localStorage.getItem("egresados")) || [];

    Swal.fire({
      title: "¿Eliminar egresado?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    }).then((result) => {
      if (result.isConfirmed) {
        lista.splice(index, 1);
        localStorage.setItem("egresados", JSON.stringify(lista));
        mostrarEgresados();
        Swal.fire("Eliminado", "El egresado ha sido eliminado.", "success");
      }
    });
  }

  // EDITAR EGRESADO
  function editarEgresado(index) {
    let lista = JSON.parse(localStorage.getItem("egresados")) || [];
    const egresado = lista[index];

    Swal.fire({
      title: "Editar egresado",
      html: `
        <input id="edit-nombre" class="swal2-input" placeholder="Nombre" value="${egresado.nombre}">
        <input id="edit-correo" class="swal2-input" placeholder="Correo" value="${egresado.correo}">
        <input id="edit-carrera" class="swal2-input" placeholder="Carrera" value="${egresado.carrera || ""}">
        <input id="edit-graduacion" class="swal2-input" placeholder="Año" value="${egresado.graduacion || ""}">
        <input id="edit-posicion" class="swal2-input" placeholder="Posición" value="${egresado.posicion || ""}">
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Guardar cambios",
      cancelButtonText: "Cancelar",
      preConfirm: () => {
        return {
          nombre: document.getElementById("edit-nombre").value,
          correo: document.getElementById("edit-correo").value,
          carrera: document.getElementById("edit-carrera").value,
          graduacion: document.getElementById("edit-graduacion").value,
          posicion: document.getElementById("edit-posicion").value
        };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        lista[index] = {
          ...egresado,
          ...result.value
        };
        localStorage.setItem("egresados", JSON.stringify(lista));
        mostrarEgresados();
        Swal.fire("Actualizado", "El egresado ha sido editado correctamente.", "success");
      }
    });
  }

  // DELEGAR EDITAR Y ELIMINAR
  tablaBody.addEventListener("click", (event) => {
    if (event.target.classList.contains("btn-eliminar")) {
      const index = event.target.getAttribute("data-index");
      eliminarEgresado(index);
    }
    if (event.target.classList.contains("btn-editar")) {
      const index = event.target.getAttribute("data-index");
      editarEgresado(index);
    }
  });

  // mostrar registros al cargar la pagina
  mostrarEgresados();
});
