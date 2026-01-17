const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');

// Campos del formulario
const fields = {
    nombre: document.getElementById('nombre'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword'),
    edad: document.getElementById('edad')
};

// Expresiones regulares
const patterns = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    password: /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/
};

const validateField = (id, isValid) => {
    const input = fields[id];
    const errorSpan = document.getElementById(`error-${id}`);

    if (isValid) {
        input.classList.add('valid');
        input.classList.remove('invalid');
        errorSpan.style.display = 'none';
    } else {
        input.classList.add('invalid');
        input.classList.remove('valid');
        errorSpan.style.display = 'block';
    }
    checkFormValidity();
};

const checkFormValidity = () => {
    const isNombreValid = fields.nombre.value.length >= 3;
    const isEmailValid = patterns.email.test(fields.email.value);
    const isPasswordValid = patterns.password.test(fields.password.value);
    const isConfirmValid = fields.confirmPassword.value === fields.password.value && fields.confirmPassword.value !== '';
    const isEdadValid = fields.edad.value >= 18;

    submitBtn.disabled = !(isNombreValid && isEmailValid && isPasswordValid && isConfirmValid && isEdadValid);
};

// Event Listeners para validación en tiempo real
fields.nombre.addEventListener('input', () => validateField('nombre', fields.nombre.value.length >= 3));
fields.email.addEventListener('input', () => validateField('email', patterns.email.test(fields.email.value)));
fields.password.addEventListener('input', () => {
    validateField('password', patterns.password.test(fields.password.value));
    validateField('confirm', fields.confirmPassword.value === fields.password.value);
});
fields.confirmPassword.addEventListener('input', () => validateField('confirm', fields.confirmPassword.value === fields.password.value));
fields.edad.addEventListener('input', () => validateField('edad', fields.edad.value >= 18));

// Manejo del envío
form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Formulario enviado con éxito! Los datos son válidos.');
});

// Resetear estados al limpiar
form.addEventListener('reset', () => {
    setTimeout(() => {
        Object.values(fields).forEach(input => {
            input.classList.remove('valid', 'invalid');
        });
        document.querySelectorAll('.error-message').forEach(span => span.style.display = 'none');
        submitBtn.disabled = true;
    }, 10);
});