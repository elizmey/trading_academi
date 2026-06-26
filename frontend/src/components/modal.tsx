// @ts-nocheck
export function openModal(html) {
  const overlay = document.getElementById('modalOverlay')
  const content = document.getElementById('modalContent')
  content.innerHTML = html
  overlay.classList.add('active')
}

export function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active')
}

window.closeModal = closeModal

export function initModal() {
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalOverlay')) closeModal()
  })
}
