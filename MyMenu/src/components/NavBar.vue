<script setup lang="ts">
import { useAuthStore } from '@/stores/authStore'
import { useCartStore } from '@/stores/cartStore'
import { useRouter } from 'vue-router'
import { computed } from 'vue'

const authStore = useAuthStore()
const cartStore = useCartStore()
const router = useRouter()

const isLoggedIn = computed(() => authStore.isAuthenticated)
const userName = computed(() => authStore.user?.username || 'Usuário')
const totalItems = computed(() => cartStore.totalItems)

const handleLogout = () => {
  authStore.logout()
}

const handleCartClick = () => {
  if (isLoggedIn.value) {
    router.push({ name: 'cart' })
  } else {
    router.push({ name: 'login', query: { redirect: '/carrinho' } })
  }
}
</script>

<template>
  <nav class="navbar">
    <div class="navbar-brand">
      <router-link :to="{ name: 'home' }">MyMenu</router-link>
    </div>
    <div class="navbar-links">
      <router-link :to="{ name: 'home' }">Cardápio</router-link>

      <a @click="handleCartClick" class="cart-link">
        Carrinho
        <span v-if="totalItems > 0" class="cart-badge">{{ totalItems }}</span>
      </a>

      <template v-if="!isLoggedIn">
        <router-link :to="{ name: 'login' }">Login</router-link>
      </template>

      <template v-else>
        <span class="user-greeting">Olá, {{ userName }}</span>
        <a @click="handleLogout" class="logout-link">Sair</a>
      </template>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #333;
  color: white;
}

.navbar-brand a {
  font-weight: bold;
  font-size: 1.5rem;
}

.navbar a {
  color: white;
  text-decoration: none;
  margin-left: 1.5rem;
  cursor: pointer;
}

.navbar a:hover {
  text-decoration: underline;
}

.navbar-links {
  display: flex;
  align-items: center;
}

.cart-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.cart-badge {
  background-color: #007bff;
  color: white;
  border-radius: 50%;
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  min-width: 1.2rem;
  height: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-greeting {
  margin-left: 1.5rem;
  color: #ccc;
}

.logout-link:hover {
  color: #ff6b6b;
}
</style>
