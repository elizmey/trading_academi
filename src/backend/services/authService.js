import { supabase } from '../config/supabase.js'

const DEMO_ACCOUNTS = [
  { email: 'admin@tradingacademy.com', password: 'admin123', role: 'admin', name: 'Director General', username: 'director' },
  { email: 'teacher@tradingacademy.com', password: 'teacher123', role: 'teacher', name: 'Prof. Carlos Trader', username: 'carlos' },
  { email: 'student@tradingacademy.com', password: 'student123', role: 'student', name: 'Ana Estudiante', username: 'ana' }
]

let demoSessionUser = null
let demoProfile = null

function matchDemoAccount(email, password) {
  return DEMO_ACCOUNTS.find(a => a.email === email && a.password === password) || null
}

export const authService = {
  isDemoMode() {
    return demoSessionUser !== null
  },

  getDemoUser() {
    return demoSessionUser
  },

  getDemoProfile() {
    return demoProfile
  },

  async login(email, password) {
    const demo = matchDemoAccount(email, password)
    if (demo) {
      demoSessionUser = { id: `demo-${demo.role}`, email: demo.email, user_metadata: { name: demo.name, username: demo.username, role: demo.role } }
      demoProfile = { id: `demo-${demo.role}`, name: demo.name, username: demo.username, email: demo.email, role: demo.role }
      return demoSessionUser
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return data.user
  },

  async register(name, username, email, password) {
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { data: { name, username, role: 'student' } }
    })
    if (error) throw error
    return data.user
  },

  async logout() {
    const wasDemo = this.isDemoMode()
    demoSessionUser = null
    demoProfile = null
    if (wasDemo) return
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  async getCurrentUser() {
    if (demoSessionUser) return demoSessionUser
    const { data: { user } } = await supabase.auth.getUser()
    return user
  },

  async getUserProfile(userId) {
    if (demoProfile && demoProfile.id === userId) return demoProfile
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    if (error) throw error
    return data
  },

  onAuthChange(callback) {
    return supabase.auth.onAuthStateChange(callback)
  }
}
