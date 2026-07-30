//script muestra los perfiles de egresados desde local storage, permite editar y eliminar
document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.querySelector(".perfil-listado");

  // mostrar perfiles
  function mostrarPerfiles() {
    contenedor.innerHTML = "<h2>Listado de egresados</h2>";
    const lista = JSON.parse(localStorage.getItem("egresados")) || [];

    lista.forEach((egresado, index) => {
      const card = document.createElement("article");
      card.classList.add("perfil-card");

      card.innerHTML = `
        <img src="assets_elementos_multimedia/imagenesss/egresado${index+1}.png" alt="Foto de ${egresado.nombre}" class="perfil-foto">
        <h3 class="perfil-nombre">${egresado.nombre}</h3>
        <p class="perfil-area">${egresado.posicion || "posición no registrada"}</p>
        <p class="perfil-carrera">${egresado.carrera || "carrera no registrada"} (${egresado.graduacion || "-"})</p>
        <div class="perfil-botones">
          <button class="btn-editar" data-index="${index}">
            <img src="assets_elementos_multimedia/imagenesss/editar.png" alt="Editar" class="icono"> Editar
          </button>
          <button class="btn-eliminar" data-index="${index}">
            <img src="assets_elementos_multimedia/imagenesss/eliminar.png" alt="Eliminar" class="icono"> Eliminar
          </button>
        </div>
      `;
      contenedor.appendChild(card);
    });
  }

  // eliminar perfil
  function eliminarPerfil(index) {
    let lista = JSON.parse(localStorage.getItem("egresados")) || [];
    Swal.fire({
      title: "¿Eliminar egresado?",
      text: "esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "sí, eliminar",
      cancelButtonText: "cancelar"
    }).then((result) => {
      if (result.isConfirmed) {
        lista.splice(index, 1);
        localStorage.setItem("egresados", JSON.stringify(lista));
        mostrarPerfiles();
        Swal.fire("eliminado", "el egresado ha sido eliminado.", "success");
      }
    });
  }

  // editar perfil
  function editarPerfil(index) {
    let lista = JSON.parse(localStorage.getItem("egresados")) || [];
    const egresado = lista[index];

    Swal.fire({
      title: "editar egresado",
      html: `
        <input id="edit-nombre" class="swal2-input" placeholder="nombre" value="${egresado.nombre}">
        <input id="edit-posicion" class="swal2-input" placeholder="posición" value="${egresado.posicion || ""}">
        <input id="edit-carrera" class="swal2-input" placeholder="carrera" value="${egresado.carrera || ""}">
        <input id="edit-graduacion" class="swal2-input" placeholder="año" value="${egresado.graduacion || ""}">
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "guardar cambios",
      cancelButtonText: "cancelar",
      preConfirm: () => {
        return {
          nombre: document.getElementById("edit-nombre").value,
          posicion: document.getElementById("edit-posicion").value,
          carrera: document.getElementById("edit-carrera").value,
          graduacion: document.getElementById("edit-graduacion").value
        };
      }
    }).then((result) => {
      if (result.isConfirmed) {
        lista[index] = { ...egresado, ...result.value };
        localStorage.setItem("egresados", JSON.stringify(lista));
        mostrarPerfiles();
        Swal.fire("actualizado", "el perfil ha sido editado correctamente.", "success");
      }
    });
  }

  // delegar eventos
  contenedor.addEventListener("click", (event) => {
    if (event.target.closest(".btn-eliminar")) {
      const index = event.target.closest(".btn-eliminar").getAttribute("data-index");
      eliminarPerfil(index);
    }
    if (event.target.closest(".btn-editar")) {
      const index = event.target.closest(".btn-editar").getAttribute("data-index");
      editarPerfil(index);
    }
  });

  // mostrar
  mostrarPerfiles();
});
