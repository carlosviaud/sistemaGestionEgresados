document.addEventListener("DOMContentLoaded", () => {
  //ref a form
  const form = document.getElementById("form-egresado");
  const API_URL = "http://localhost:3000/egresados"; // La ruta POST del backend

  // selección de todos los campos obligatorios (atributo required)
  const campos = form.querySelectorAll("[required]"); // nuevocambio: no mas "input" para incluir <select> o <textarea>

  //funciones de validación para cada campo específico 
  // funciones devuelven true si el valor es válido, false si no lo es.

  // Validar cédula: exactamente 9 dígitos numéricos
  function validarCedula(valor) {
    return /^[0-9]{9}$/.test(valor);
  }

  //validar correo electrónico con expresión regular estándar
  function validarCorreo(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
  }

  // Validar teléfono: 8 dígitos numéricos exactos btw
  function validarTelefono(valor) {
    return /^[0-9]{8}$/.test(valor);
  }

  //R3SALTAR CAMPOS CON ERROR: recorre todos los campos obligatorios
  //y tmb aplica clase .input-error si hay error, y acumula mensajes personalizados para mostrar en sweetAlert2
  function resaltarErrores() {
    let error = false;
    let mensajesError = []; // lista de mensajes personalizados

    campos.forEach(input => {
      const valor = input.value.trim();
      let valido = true;

      // validaciones específicas según el campo
      if (input.id === "identificacion") {
        valido = validarCedula(valor);
        if (!valido) mensajesError.push("La identificación debe tener exactamente 9 dígitos numéricos.");
      } else if (input.id === "correo") {
        valido = validarCorreo(valor);
        if (!valido) mensajesError.push("El correo electrónico no tiene un formato válido.");
      } else if (input.id === "telefono") {
        valido = validarTelefono(valor);
        if (!valido) mensajesError.push("El teléfono debe tener exactamente 8 dígitos numéricos.");
      } else {
        valido = valor !== "";
        if (!valido) mensajesError.push(`El campo "${input.id}" es obligatorio.`);
      }

      //4plica clase visual de error si no es válido
      if (!valido) {
        input.classList.add("input-error");
        error = true;
      } else {
        input.classList.remove("input-error");
      }
    });

    return { error, mensajesError };
  }

  // GUARDAR DATOS EN MONGODB  el posttttt
  async function guardarEgresado() {
    //crear el objeto con los datos EXACTOSS que espera el backend
    const egresado = {
      identificacion: document.getElementById("identificacion").value.trim(),
      nombreCompleto: document.getElementById("nombre").value.trim(),
      correoElectronico: document.getElementById("correo").value.trim(),
      telefono: document.getElementById("telefono").value.trim(),
      puestoActual: document.getElementById("posicion").value.trim()
    };

    try {
      //hacer petición post al backend
      const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json" // Especificar que envío JSON
        },
        body: JSON.stringify(egresado) //convertir el objeto js a texto JSON
      });

      if (!respuesta.ok) {
        throw new Error("Error al guardar en el servidor");
      }

      //si servidor responde bien, limpiar el formulario y avisar al usuario
      form.reset();

      Swal.fire({
        title: "Registro exitoso",
        text: "El egresado ha sido guardado correctamente en la base de datos.",
        icon: "success",
        confirmButtonText: "Aceptar"
      });

      //SINCRONIZAR POST CON GET
      // Verificar si las funciones de las otras páginas existen y las invoca para actualizar sin recargar
      if (typeof window.mostrarEgresados === "function") {
        window.mostrarEgresados();
      }
      if (typeof window.mostrarPerfiles === "function") {
        window.mostrarPerfiles();
      }

    } catch (error) {
      console.error("Error al guardar:", error);
      Swal.fire({
        title: "Error al procesar", // nuevocambio: mensaje ajustado yurskis
        text: "Hubo un problema al intentar guardar el registro. Revisa tu conexión o los datos enviados.",
        icon: "error",
        confirmButtonText: "Entendido"
      });
    }
  }

  //ENVÍO se ejecuta cuando se envía el formulario
  form.addEventListener("submit", async (event) => {
    event.preventDefault(); // evita recarga de página

    const { error, mensajesError } = resaltarErrores();

    if (error) {
      // Mostrar mensajes de error personalizados con SweetAlert2
      Swal.fire({
        title: "Campos inválidos",
        html: mensajesError.join("<br>"), // muestra lista de errores en formato HTML
        icon: "error",
        confirmButtonText: "Entendido"
      });
    } else {
      //Llamae a la función asíncrona para guardar en la bd
      await guardarEgresado();
    }
  });
});