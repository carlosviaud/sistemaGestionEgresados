// script muestra edita y elimina egresados desde bd
document.addEventListener("DOMContentLoaded", () => {
  const tablaBody = document.querySelector(".tabla-egresados tbody");
  
  const API_URL = "http://localhost:3000/egresados"; // CAMBIO: Se agregó la 's' al final
  
  let egresadosData = []; // Variable temporal para tener los datos a mano sin consultar la base de datos a cada rato

  // MOSTRAR EGRESADOS EN LA TABLA (GET)
  async function mostrarEgresados() {
    tablaBody.innerHTML = ""; // limpiar tabla
    
    try {
      //gET al backend
      const respuesta = await fetch(API_URL);
      if (!respuesta.ok) throw new Error("Error al obtener los datos del servidor");
      
      //respuesta a JSON y la guardamos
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
          //DELETE al backend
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

  //EDITAR EGRESADO (PUT)
  function editarEgresado(id) {
    // Buscar al egresado específico usando su ID
    const egresado = egresadosData.find(e => e._id === id);
    if (!egresado) return;

    Swal.fire({
      title: "Editar egresado",
      // CAMBIO: Se adaptaron los inputs a lo que permite el modelo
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
        // CAMBIO: Se devuelven las llaves exactas del modelo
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

  // DELEGAR EDITAR Y ELIMINAR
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