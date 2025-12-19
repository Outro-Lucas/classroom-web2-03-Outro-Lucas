<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  identifier: '',
  password: '',
})

const errors = reactive({
  identifier: '',
  password: '',
})

const validateIdentifier = () => {
  errors.identifier = ''
  if (!form.value.identifier.trim()) {
    errors.identifier = 'Email ou nome de usuário é obrigatório'
    return false
  }
  return true
}

const validatePassword = () => {
  errors.password = ''
  if (!form.value.password) {
    errors.password = 'Senha é obrigatória'
    return false
  }
  return true
}

const validateForm = () => {
  const isIdentifierValid = validateIdentifier()
  const isPasswordValid = validatePassword()

  return isIdentifierValid && isPasswordValid
}

const handleSubmit = async () => {
  errors.identifier = ''
  errors.password = ''

  if (!validateForm()) {
    return
  }

  await authStore.login(form.value)
}
</script>

<template>
  <div class="login-view">
    <form class="login-form" @submit.prevent="handleSubmit">
      <h2>Login</h2>

      <div v-if="authStore.error" class="error-message">
        {{ authStore.error }}
      </div>

      <div class="form-group">
        <label for="identifier">Email ou Nome de usuário:</label>
        <input
          type="text"
          id="identifier"
          v-model="form.identifier"
          @blur="validateIdentifier"
          :class="{ error: errors.identifier }"
        />
        <div v-if="errors.identifier" class="field-error">{{ errors.identifier }}</div>
      </div>

      <div class="form-group">
        <label for="password">Senha:</label>
        <input
          type="password"
          id="password"
          v-model="form.password"
          @blur="validatePassword"
          :class="{ error: errors.password }"
        />
        <div v-if="errors.password" class="field-error">{{ errors.password }}</div>
      </div>

      <button type="submit" :disabled="authStore.isLoading">
        {{ authStore.isLoading ? 'Entrando...' : 'Entrar' }}
      </button>

      <p class="register-link">
        Não tem uma conta? <router-link :to="{ name: 'register' }">Cadastre-se</router-link>
      </p>
    </form>
  </div>
</template>

<style scoped>
.login-view {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

.login-form {
  width: 100%;
  max-width: 400px;
  padding: 2rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  background-color: #f9f9f9;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
}

input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

input.error {
  border-color: #dc3545;
}

button {
  width: 100%;
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  background-color: #007bff;
  color: white;
  font-size: 1rem;
  cursor: pointer;
}

button:hover:not(:disabled) {
  background-color: #0056b3;
}

button:disabled {
  background-color: #6c757d;
  cursor: not-allowed;
}

.register-link {
  margin-top: 1rem;
  text-align: center;
}

.error-message {
  background-color: #f8d7da;
  color: #721c24;
  padding: 0.75rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.field-error {
  color: #dc3545;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}
</style>