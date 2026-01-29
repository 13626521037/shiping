import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAdminStore = defineStore('admin', () => {
  const admin = ref(null)
  const token = ref(sessionStorage.getItem('admin_token') || '')

  const setToken = (t) => { token.value = t; sessionStorage.setItem('admin_token', t) }
  const setAdmin = (a) => { admin.value = a }
  const logout = () => { token.value = ''; admin.value = null; sessionStorage.removeItem('admin_token') }
  const isLoggedIn = () => !!token.value

  return { admin, token, setToken, setAdmin, logout, isLoggedIn }
})
