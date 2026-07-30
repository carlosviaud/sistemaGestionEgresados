// ===============================
// REGISTRO DE EGRESADOS - CENFOTEC
// ===============================
// Este script valida los campos del formulario, muestra mensajes con SweetAlert2
// y guarda los datos en Local Storage para persistencia local.
// Autor: Carlos Viaud
// Fecha: Julio 2026
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  // Referencia al formulario principal
  const form = document.getElementById("form-egresado");

  // Selección de todos los campos obligatorios (atributo required)
  const campos = form.querySelectorAll("input[required]");

  // -------------------------------
  // FUNCIONES DE VALIDACIÓN
  // -------------------------------
  // Cada función devuelve true si el valor es válido, false si no lo es.

  // Validar cédula: exactamente 9 dígitos numéricos
  function validarCedula(valor) {
    return /^[0-9]{9}$/.test(valor);
  }

  // Validar correo electrónico con expresión regular estándar
  function validarCorreo(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
  }

  // Validar teléfono: exactamente 8 dígitos numéricos
  function validarTelefono(valor) {
    return /^[0-9]{8}$/.test(valor);
  }

  // -------------------------------
  // RESALTAR CAMPOS CON ERROR
  // -------------------------------
  // Esta función recorre todos los campos obligatorios,
  // aplica la clase .input-error si hay error,
  // y acumula mensajes personalizados para mostrar en SweetAlert2.
  function resaltarErrores() {
    let error = false;
    let mensajesError = []; // lista de mensajes personalizados

    campos.forEach(input => {
      const valor = input.value.trim();
      let valido = true;

      // Validaciones específicas según el campo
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

      // Aplicar clase visual de error si no es válido
      if (!valido) {
        input.classList.add("input-error");
        error = true;
      } else {
        input.classList.remove("input-error");
      }
    });

    return { error, mensajesError };
  }

  // -------------------------------
  // GUARDAR DATOS EN LOCAL STORAGE
  // -------------------------------
  // Esta función crea un objeto con los datos del egresado
  // y lo guarda en Local Storage bajo la clave "egresados".
  function guardarEgresado() {
    const egresado = {
      id: document.getElementById("identificacion").value.trim(),
      nombre: document.getElementById("nombre").value.trim(),
      correo: document.getElementById("correo").value.trim(),
      telefono: document.getElementById("telefono").value.trim(),
      fecha: document.getElementById("fecha").value.trim(),
      carrera: document.getElementById("carrera").value.trim(),
      graduacion: document.getElementById("graduacion").value.trim(),
      posicion: document.getElementById("posicion").value.trim()
    };

    // Obtener lista existente o crear nueva
    let lista = JSON.parse(localStorage.getItem("egresados")) || [];
    lista.push(egresado);

    // Guardar en Local Storage
    localStorage.setItem("egresados", JSON.stringify(lista));
  }

  // -------------------------------
  // EVENTO PRINCIPAL DE ENVÍO
  // -------------------------------
  // Este bloque se ejecuta cuando el usuario envía el formulario.
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Evita recarga de página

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
      // Guardar y confirmar
      guardarEgresado();
      form.reset(); // Limpia el formulario

      Swal.fire({
        title: "Registro exitoso",
        text: "El egresado ha sido registrado correctamente.",
        icon: "success",
        confirmButtonText: "Aceptar"
      });
    }
  });
});
