// @ts-nocheck
export function renderLogin(loginPage, registerPage, app, authService, navigateTo, showToast) {
  loginPage.style.display = 'flex'
  registerPage.style.display = 'none'
  app.classList.remove('active')

  document.getElementById('linkToRegister').addEventListener('click', (e) => {
    e.preventDefault()
    navigateTo('/register')
  })

  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault()
    const email = document.getElementById('loginEmail').value.trim()
    const pass = document.getElementById('loginPass').value.trim()
    try {
      await authService.login(email, pass)
      showToast('Inicio de sesión exitoso', 'success')
      navigateTo('/dashboard')
    } catch (err) {
      showToast(err.message || 'Error al iniciar sesión', 'error')
    }
  })
}
