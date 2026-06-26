// @ts-nocheck
import API from '../api/index.js'

export const authService = {
  isDemoMode: () => API.isDemoMode(),
  getDemoUser: () => null,
  getDemoProfile: () => null,
  login: (email, password) => API.login(email, password),
  register: (name, username, email, password) => API.register(name, username, email, password),
  logout: () => API.logout(),
  getCurrentUser: () => API.getCurrentUser(),
  getUserProfile: (userId) => API.getUserProfile(userId),
  signInWithGoogle: () => API.signInWithGoogle(),
  onAuthChange: (cb) => API.onAuthChange(cb),
}
