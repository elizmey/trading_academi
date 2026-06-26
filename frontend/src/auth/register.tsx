// @ts-nocheck
export function renderRegister(loginPage, registerPage, app, authService, navigateTo, showToast) {
  loginPage.style.display = 'none'
  registerPage.style.display = 'flex'
  app.classList.remove('active')

  document.getElementById('linkToLogin').addEventListener('click', (e) => {
    e.preventDefault()
    navigateTo('/login')
  })

  document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const name = document.getElementById('regName').value.trim()
    const username = document.getElementById('regUsername').value.trim()
    const email = document.getElementById('regEmail').value.trim()
    const password = document.getElementById('regPass').value.trim()

    if (password.length < 6) {
      showToast('La contraseña debe tener al menos 6 caracteres', 'error')
      return
    }

    try {
      await authService.register(name, username, email, password)
      showToast('Registro completo. Revisa tu email o inicia sesión.', 'success')
      navigateTo('/login')
    } catch (err) {
      showToast(err.message || 'Error al registrarse', 'error')
    }
  })
}
