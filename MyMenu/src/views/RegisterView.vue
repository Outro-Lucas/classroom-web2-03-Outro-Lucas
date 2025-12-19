<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  name: '',
  email: '',
  password: '',
})

const errors = reactive({
  name: '',
  email: '',
  password: '',
})

const validateName = () => {
  errors.name = ''
  if (!form.value.name.trim()) {
    errors.name = 'Nome é obrigatório'
    return false
  }
  if (form.value.name.length < 3) {
    errors.name = 'Nome deve ter pelo menos 3 caracteres'
    return false
  }
  return true
}

const validateEmail = () => {
  errors.email = ''
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!form.value.email.trim()) {
    errors.email = 'Email é obrigatório'
    return false
  }
  if (!emailRegex.test(form.value.email)) {
    errors.email = 'Email inválido'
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
  if (form.value.password.length < 6) {
    errors.password = 'Senha deve ter pelo menos 6 caracteres'
    return false
  }
  return true
}

const validateForm = () => {
  const isNameValid = validateName()
  const isEmailValid = validateEmail()
  const isPasswordValid = validatePassword()

  return isNameValid && isEmailValid && isPasswordValid
}

const handleSubmit = async () => {
  errors.name = ''
  errors.email = ''
  errors.password = ''

  if (!validateForm()) {
    return
  }

  // Se passou na validação, faz o registro
  await authStore.register(form.value)
}
</script>

<template>
  <div class="register-view">
    <form class="register-form" @submit.prevent="handleSubmit">
      <h2>Cadastro</h2>

      <div v-if="authStore.error" class="error-message">
        {{ authStore.error }}
      </div>

      <div class="form-group">
        <label for="name">Nome de usuário:</label>
        <input
          type="text"
          id="name"
          v-model="form.name"
          @blur="validateName"
          :class="{ error: errors.name }"
        />
        <div v-if="errors.name" class="field-error">{{ errors.name }}</div>
      </div>

      <div class="form-group">
        <label for="email">Email:</label>
        <input
          type="email"
          id="email"
          v-model="form.email"
          @blur="validateEmail"
          :class="{ error: errors.email }"
        />
        <div v-if="errors.email" class="field-error">{{ errors.email }}</div>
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
        {{ authStore.isLoading ? 'Cadastrando...' : 'Cadastrar' }}
      </button>

      <p class="login-link">
        Já tem uma conta? <router-link :to="{ name: 'login' }">Faça o login</router-link>
      </p>
    </form>
  </div>
</template>

<style scoped>
.register-view {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

.register-form {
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
  background-color: #28a745;
  color: white;
  font-size: 1rem;
  cursor: pointer;
}

button:hover:not(:disabled) {
  background-color: #218838;
}

button:disabled {
  background-color: #6c757d;
  cursor: not-allowed;
}

.login-link {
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