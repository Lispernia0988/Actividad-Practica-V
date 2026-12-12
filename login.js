
// Conexión con Supabase
const SUPABASE_URL = "https://hypxybgvxvpwfqflijty.supabase.co";

const SUPABASE_KEY = "sb_publishable_x6A2XiGzM9F2Qlk9xwBUvA_UK3HoJJz";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// Obtener elementos del formulario
const formulario = document.getElementById("formularioLogin");
const mensaje = document.getElementById("mensaje");

// Validar usuario y contraseña
formulario.addEventListener("submit", async function(event) {

    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const contrasena = document.getElementById("contrasena").value;

    mensaje.style.color = "blue";
    mensaje.textContent = "Verificando datos...";

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: usuario,
        password: contrasena
    });

    if (error) {
        mensaje.style.color = "red";
        mensaje.textContent = "Usuario o contraseña inválidos.";
    } else {
        mensaje.style.color = "green";
        mensaje.textContent = "Inicio de sesión exitoso.";

        window.location.href = "bienvenida.html";
    }

});
