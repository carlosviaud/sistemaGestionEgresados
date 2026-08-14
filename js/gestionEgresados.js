// script muestra edita y elimina egresados desde bd
document.addEventListener("DOMContentLoaded", () => {
  const tablaBody = document.querySelector(".tabla-egresados tbody");
  
  const API_URL = "http://localhost:3000/egresados";
  
  let egresadosData = []; //v4riable temporal para tener los datos a mano sin consultar la base de datos a cada rato

  // mostrar los egresados en tabla (GET)
  async function mostrarEgresados() {
    tablaBody.innerHTML = ""; // limpiar tabla
    
    try {
      //gET al backend
      const respuesta = await fetch(API_URL);
      if (!respuesta.ok) throw new Error("Error al obtener los datos del servidor");
      
      //respuesta a JSON
      egresadosData = await respuesta.json();

      egresadosData.forEach((egresado) => {
        const fila = document.createElement("tr");
        // CAMBIO: Se ajustaron los nombres de las propiedades para que coincidan con el backend
        fila.innerHTML = `
          <td>${egresado.identificacion}</td> 
          <td>${egresado.nombreCompleto}</td>
          <td>${egresado.correoElectronico}</td>
          <td>-</td> <!-- Omitido porque carrera no está en el backend -->
          <td>-</td> <!-- Omitido porque graduacion no está en el backend -->
          <td>${egresado.puestoActual || "-"}</td>
          <td>
            <button class="btn-editar" data-id="${egresado._id}">Editar</button>
            <button class="btn-eliminar" data-id="${egresado._id}">Eliminar</button>
          </td>
        `;
        tablaBody.appendChild(fila);
      });
    } catch (error) {
      console.error("Error:", error);
      Swal.fire("Error de conexión", "No se pudieron cargar los egresados desde la base de datos.", "error");
    }
  }

  //Hacer la función de GET global para que el formulario post pueda invocarla y actualizar la tabla
  window.mostrarEgresados = mostrarEgresados;

  //ELIMINAR EGRESADO 
  function eliminarEgresado(id) {
    Swal.fire({
      title: "¿Eliminar egresado?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          //delete al backend
          const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
          });
          
          if (!respuesta.ok) throw new Error("Error al intentar eliminar");

          await mostrarEgresados(); // Volvemos a pedir los datos frescos para actualizar la tabla (Cumple regla de la rúbrica)
          Swal.fire("Eliminado", "El egresado ha sido eliminado de la base de datos.", "success");
        } catch (error) {
          console.error("Error:", error);
          Swal.fire("Error", "Hubo un problema al eliminar el registro.", "error");
        }
      }
    });
  }

  //EDITAR EGRESADO PUT
  function editarEgresado(id) {
    // Buscar al egresado específico usando su ID
    const egresado = egresadosData.find(e => e._id === id);
    if (!egresado) return;

    Swal.fire({
      title: "Editar egresado",
      //inputs del backend
      html: `
        <input id="edit-nombre" class="swal2-input" placeholder="Nombre" value="${egresado.nombreCompleto}">
        <input id="edit-correo" class="swal2-input" placeholder="Correo" value="${egresado.correoElectronico}">
        <input id="edit-telefono" class="swal2-input" placeholder="Teléfono" value="${egresado.telefono}">
        <input id="edit-posicion" class="swal2-input" placeholder="Posición" value="${egresado.puestoActual || ""}">
      `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: "Guardar cambios",
      cancelButtonText: "Cancelar",
      preConfirm: () => {
        // llaves exactas del modelo
        return {
          nombreCompleto: document.getElementById("edit-nombre").value,
          correoElectronico: document.getElementById("edit-correo").value,
          telefono: document.getElementById("edit-telefono").value,
          puestoActual: document.getElementById("edit-posicion").value
        };
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          // Petición PUT para actualizar datos en el backend
          const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "PUT", 
            headers: {
              "Content-Type": "application/json" // enviar JSON
            },
            body: JSON.stringify(result.value) // enviar datos del formulario
          });

          if (!respuesta.ok) throw new Error("Error al actualizar");

          await mostrarEgresados(); // actualizar tabla sin recargar la página
          Swal.fire("Actualizado", "El egresado ha sido editado correctamente en la base de datos.", "success");
        } catch (error) {
          console.error("Error:", error);
          Swal.fire("Error", "No se pudieron guardar los cambios.", "error");
        }
      }
    });
  }

  // edit y eliminar
  tablaBody.addEventListener("click", (event) => {
    if (event.target.classList.contains("btn-eliminar")) {
      const id = event.target.getAttribute("data-id"); // sacar el data-id
      eliminarEgresado(id);
    }
    if (event.target.classList.contains("btn-editar")) {
      const id = event.target.getAttribute("data-id");
      editarEgresado(id);
    }
  });

  // mostrar registros al cargar la página
  mostrarEgresados();
});