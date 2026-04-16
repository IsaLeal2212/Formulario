// Seleccionar formulario
const form = document.querySelector("form");

// 📌 Validación en tiempo real
const inputs = document.querySelectorAll("input, select");

inputs.forEach(input => {
    input.addEventListener("input", () => {
        if (input.checkValidity()) {
            input.style.borderColor = "green";
        } else {
            input.style.borderColor = "red";
        }
    });
});

// 📌 Validar hobbies (mínimo 1)
function validarHobbies() {
    const hobbies = document.querySelectorAll('input[name="hobbies"]:checked');
    return hobbies.length > 0;
}

// 📌 Contador de caracteres en comentarios
const textarea = document.getElementById("comentarios");

const contador = document.createElement("div");
contador.style.fontSize = "12px";
contador.style.textAlign = "right";
textarea.parentNode.appendChild(contador);

textarea.addEventListener("input", () => {
    contador.textContent = textarea.value.length + " caracteres";
});

// 📌 Evento submit
form.addEventListener("submit", function (e) {

    // Validar hobbies
    if (!validarHobbies()) {
        alert("Debes seleccionar al menos un hobby");
        e.preventDefault();
        return;
    }

    // Confirmación
    const confirmar = confirm("¿Seguro que deseas enviar el formulario?");

    if (!confirmar) {
        e.preventDefault();
    }
});