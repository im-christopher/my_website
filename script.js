// Validación del formulario siguiendo el patrón de Bootstrap
(function () {
  'use strict'
  const forms = document.querySelectorAll('.needs-validation')

  Array.prototype.slice.call(forms)
    .forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        } else {
          // Simulación de envío: aquí conectarías con API o servicio de correo
          event.preventDefault()
          const btn = form.querySelector('button[type="submit"]')
          btn.disabled = true
          btn.innerHTML = 'Enviando...'

          setTimeout(() => {
            btn.disabled = false
            btn.innerHTML = 'Enviar'
            form.reset()
            form.classList.remove('was-validated')
            alert('Mensaje enviado. Gracias — responderé pronto.')
          }, 900)
        }

        form.classList.add('was-validated')
      }, false)
    })
})()