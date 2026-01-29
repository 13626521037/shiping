import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getMe } from '@/api'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const token = ref(sessionStorage.getItem('token') || '')
  const loading = ref(false)

  const setToken = (t) => {
    token.value = t
    sessionStorage.setItem('token', t)
  }

  const setUser = (u) => {
    user.value = u
  }

  const fetchUser = async () => {
    if (token.value && !user.value && !loading.value) {
      loading.value = true
      try {
        user.value = await getMe()
      } catch (e) {
        logout()
      } finally {
        loading.value = false
      }
    }
    return user.value
  }

  const logout = () => {
    token.value = ''
    user.value = null
    sessionStorage.removeItem('token')
  }

  const isLoggedIn = () => !!token.value

  return { user, token, loading, setToken, setUser, fetchUser, logout, isLoggedIn }
})
