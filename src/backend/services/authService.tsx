// @ts-nocheck
import { supabase } from '../config/supabase.js'

async function hashStr(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str))
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
}

const DEMO_HASHES = [
  { email: 'admin@tradingacademy.com', hash: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', role: 'admin', name: 'Director General', username: 'director' },
  { email: 'teacher@tradingacademy.com', hash: 'cde383eee8ee7a4400adf7a15f716f179a2eb97646b37e089eb8d6d04e663416', role: 'teacher', name: 'Prof. Carlos Trader', username: 'carlos' },
  { email: 'student@tradingacademy.com', hash: '703b0a3d6ad75b649a28adde7d83c6251da457549263bc7ff45ec709b0a8448b', role: 'student', name: 'Ana Estudiante', username: 'ana' }
]

let demoSessionUser = null
let demoProfile = null

async function matchDemoAccount(email, password) {
  const inputHash = await hashStr(password)
  return DEMO_HASHES.find(a => a.email === email && a.hash === inputHash) || null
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
    const demo = await matchDemoAccount(email, password)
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
