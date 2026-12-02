import { ref, computed } from 'vue'
import { api, ambilToken, simpanToken, hapusToken } from './api.js'

const token = ref(ambilToken())

export const sudahLogin = computed(() => token.value !== null)

export async function login(email, password) {
  const hasil = await api('/auth/login', { method: 'POST', body: { email, password } })
  simpanToken(hasil.data.token)
  token.value = hasil.data.token
}

export function logout() {
  hapusToken()
  token.value = null
}
