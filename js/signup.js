document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-signup");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const usuario = {
      nombre: document.getElementById("nombre").value.trim(),
      correo: document.getElementById("correo").value.trim(),
      password: document.getElementById("password").value.trim(),
      confirmar: document.getElementById("confirmar").value.trim(),
      rol: document.getElementById("rol").value.trim()
    };

    let errores = [];
    if (!usuario.nombre) errores.push("el nombre completo es obligatorio.");
    if (!usuario.correo) errores.push("el correo institucional es obligatorio.");
    if (!usuario.password) errores.push("la contraseña es obligatoria.");
    if (!usuario.confirmar) errores.push("debe confirmar la contraseña.");
    if (usuario.password && usuario.confirmar && usuario.password !== usuario.confirmar) {
      errores.push("las contraseñas no coinciden.");
    }
    if (!usuario.rol) errores.push("el rol dentro de la universidad es obligatorio.");

    if (errores.length > 0) {
      Swal.fire({
        title: "campos inválidos",
        html: errores.join("<br>"),
        icon: "error",
        confirmButtonText: "entendido"
      });
    } else {
      let lista = JSON.parse(localStorage.getItem("usuarios")) || [];
      lista.push({
        nombre: usuario.nombre,
        correo: usuario.correo,
        password: usuario.password,
        rol: usuario.rol
      });
      localStorage.setItem("usuarios", JSON.stringify(lista));
      form.reset();
      Swal.fire({
        title: "registro exitoso",
        text: "usuario registrado correctamente.",
        icon: "success",
        confirmButtonText: "aceptar"
      });
    }
  });
});
