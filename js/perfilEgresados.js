//script muestra los perfiles de egresados desde MongoDB, permite editar y eliminar
document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.querySelector(".perfil-listado");
  const API_URL = "http://localhost:3000/egresados"; //API del backend
  
  let perfilesData = []; // Para guardar datos localmente y facilitar la edición

  // mostrar perfiles (GET)
  async function mostrarPerfiles() {
    contenedor.innerHTML = "<h2>Listado de egresados</h2>";
    
    try {
      const respuesta = await fetch(API_URL);
      if (!respuesta.ok) throw new Error("Error de conexión");
      
      perfilesData = await respuesta.json();

      perfilesData.forEach((egresado, index) => {
        const card = document.createElement("article");
        card.classList.add("perfil-card");

        // CAMBIO: Aseguramos una imagen rotativa para el ejemplo (1 al 3) y usamos los nombres del backend
        card.innerHTML = `
          <img src="assets_elementos_multimedia/imagenesss/egresado${(index % 3) + 1}.png" alt="Foto de ${egresado.nombreCompleto}" class="perfil-foto">
          <h3 class="perfil-nombre">${egresado.nombreCompleto}</h3>
          <p class="perfil-area">${egresado.puestoActual || "posición no registrada"}</p>
          <p class="perfil-carrera">Carrera no registrada en BD</p>
          <div class="perfil-botones">
            <button class="btn-editar" data-id="${egresado._id}">
              <img src="assets_elementos_multimedia/imagenesss/editar.png" alt="Editar" class="icono"> Editar
            </button>
            <button class="btn-eliminar" data-id="${egresado._id}">
              <img src="assets_elementos_multimedia/imagenesss/eliminar.png" alt="Eliminar" class="icono"> Eliminar
            </button>
          </div>
        `;
        contenedor.appendChild(card);
      });
    } catch (error) {
      console.error(error);
      contenedor.innerHTML += "<p>Error al cargar los perfiles.</p>";
    }
  }

  //Hacer la función global para que registro.js pueda llamarla si están en la misma vista
  window.mostrarPerfiles = mostrarPerfiles;

  // eliminar perfil (DELETE)
  function eliminarPerfil(id) {
    Swal.fire({
      title: "¿Eliminar egresado?",
      text: "esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "sí, eliminar",
      cancelButtonText: "cancelar"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const respuesta = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
          if (!respuesta.ok) throw new Error("Error al eliminar");
          
          await mostrarPerfiles();
          Swal.fire("eliminado", "el egresado ha sido eliminado.", "success");
        } catch (error) {
          Swal.fire("Error", "No se pudo eliminar el registro", "error");
        }
      }
    });
  }

  // editar perfil (PUT)
  function editarPerfil(id) {
    const egresado = perfilesData.find(e => e._id === id);
    if (!egresado) return;

    Swal.fire({
      title: "editar egresado",
      html: `
        <input id="edit-nombre" class="swal2-input" placeholder="nombre" value="${egresado.nombreCompleto}">
        <input id="edit-posicion" class="swal2-input" placeholder="posición" value="${egresado.puestoActual || ""}">
        <input id="edit-correo" class="swal2-input" placeholder="correo" value="${egresado.correoElectronico}">
        <input id="edit-telefono" class="swal2-input" placeholder="teléfono" value="${egresado.telefono}">
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "guardar cambios",
      cancelButtonText: "cancelar",
      preConfirm: () => {
        return {
          nombreCompleto: document.getElementById("edit-nombre").value,
          puestoActual: document.getElementById("edit-posicion").value,
          correoElectronico: document.getElementById("edit-correo").value,
          telefono: document.getElementById("edit-telefono").value
        };
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(result.value)
          });

          if (!respuesta.ok) throw new Error("Error al actualizar");
          
          await mostrarPerfiles();
          Swal.fire("actualizado", "el perfil ha sido editado correctamente.", "success");
        } catch (error) {
          Swal.fire("Error", "No se guardaron los cambios", "error");
        }
      }
    });
  }

  // delegar eventos
  contenedor.addEventListener("click", (event) => {
    // CAMBIO: Ahora buscamos el atributo data-id (que viene de MongoDB)
    if (event.target.closest(".btn-eliminar")) {
      const id = event.target.closest(".btn-eliminar").getAttribute("data-id");
      eliminarPerfil(id);
    }
    if (event.target.closest(".btn-editar")) {
      const id = event.target.closest(".btn-editar").getAttribute("data-id");
      editarPerfil(id);
    }
  });

  // mostrar al cargar
  mostrarPerfiles();
});