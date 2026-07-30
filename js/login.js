document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-login");
  const toggleBtn = document.querySelector(".toggle-password");
  const passwordInput = document.getElementById("password");

  // mostrar/ocultar contraseña
  toggleBtn.addEventListener("click", () => {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      toggleBtn.textContent = "ocultar";
    } else {
      passwordInput.type = "password";
      toggleBtn.textContent = "mostrar";
    }
  });

  // evento submit
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    let errores = [];
    if (!usuario) errores.push("el usuario o correo es obligatorio.");
    if (!password) errores.push("la contraseña es obligatoria.");

    if (errores.length > 0) {
      Swal.fire({
        title: "campos inválidos",
        html: errores.join("<br>"),
        icon: "error",
        confirmButtonText: "entendido"
      });
      return;
    }

    // obtener usuarios registrados
    const lista = JSON.parse(localStorage.getItem("usuarios")) || [];
    const encontrado = lista.find(u => (u.correo === usuario || u.nombre === usuario) && u.password === password);

    if (encontrado) {
      Swal.fire({
        title: "bienvenido",
        text: `hola ${encontrado.nombre}, acceso concedido.`,
        icon: "success",
        confirmButtonText: "continuar"
      }).then(() => {
        // redirigir a inicio
        window.location.href = "paginicio_cv.html";
      });
      form.reset();
    } else {
      Swal.fire({
        title: "error",
        text: "credenciales incorrectas.",
        icon: "error",
        confirmButtonText: "intentar de nuevo"
      });
    }
  });
});
