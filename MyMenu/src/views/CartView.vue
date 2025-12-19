<script setup lang="ts">
import { useCartStore } from '@/stores/cartStore'
import { useAuthStore } from '@/stores/authStore'
import { useNotificationStore } from '@/stores/notificationsStore'
import { useRouter } from 'vue-router'
import { computed } from 'vue'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const notificationStore = useNotificationStore()

if (!authStore.isAuthenticated) {
  router.push({ name: 'login', query: { redirect: '/carrinho' } })
}

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

const handleRemoveItem = (itemId: number, itemName: string) => {
  cartStore.removeItem(itemId)
  notificationStore.addSuccess(`"${itemName}" removido do carrinho`)
}

const handleClearCart = () => {
  if (confirm('Tem certeza que deseja limpar o carrinho?')) {
    const itemCount = cartStore.totalItems
    cartStore.clearCart()
    notificationStore.addSuccess(`Carrinho limpo! ${itemCount} item(s) removido(s)`)
  }
}

const handleCheckout = () => {
  notificationStore.addSuccess('Pedido finalizado com sucesso!')
  cartStore.clearCart()
}

// Calcular totais
const totalItemsCount = computed(() => cartStore.totalItems)
const totalPrice = computed(() => cartStore.totalPrice)
</script>

<template>
  <div class="cart-view">
    <h2>Seu Carrinho</h2>

    <!-- Carrinho vazio -->
    <div v-if="cartStore.isEmpty" class="empty-cart">
      <p>Seu carrinho está vazio.</p>
      <router-link :to="{ name: 'home' }">Ver cardápio</router-link>
    </div>

    <!-- Carrinho com itens -->
    <div v-else>
      <ul class="cart-items">
        <li v-for="cartItem in cartStore.items" :key="cartItem.id" class="cart-item">
          <div class="item-info">
            <span class="item-name">{{ cartItem.name }}</span>
            <div class="item-details">
              <span class="item-quantity">Quantidade: {{ cartItem.quantity }}</span>
              <span class="item-price">{{
                formatCurrency(cartItem.price * cartItem.quantity)
              }}</span>
            </div>
          </div>
          <button @click="handleRemoveItem(cartItem.id, cartItem.name)" class="remove-btn">
            Remover
          </button>
        </li>
      </ul>

      <div class="cart-summary">
        <p>Total de itens: {{ totalItemsCount }}</p>
        <p class="total-price">Total: {{ formatCurrency(totalPrice) }}</p>
        <button @click="handleCheckout" class="checkout-btn">Finalizar Pedido</button>
        <button @click="handleClearCart" class="clear-btn">Limpar Carrinho</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-view {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.empty-cart {
  text-align: center;
  padding: 2rem;
  border: 1px dashed #ccc;
  border-radius: 8px;
}

.cart-items {
  list-style: none;
  padding: 0;
  margin: 0;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #eee;
}

.item-info {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.item-details {
  display: flex;
  justify-content: space-between;
  margin-top: 0.5rem;
}

.item-name {
  font-weight: bold;
  font-size: 1.1rem;
}

.item-quantity {
  color: #666;
}

.item-price {
  font-weight: bold;
}

.remove-btn {
  background: #dc3545;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}

.remove-btn:hover {
  background: #c82333;
}

.cart-summary {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 2px solid #000;
  text-align: right;
}

.total-price {
  font-size: 1.2rem;
  font-weight: bold;
  margin: 0.5rem 0;
}

.checkout-btn,
.clear-btn {
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  color: white;
  cursor: pointer;
  font-size: 1rem;
}

.checkout-btn {
  background-color: #28a745;
}

.checkout-btn:hover {
  background-color: #218838;
}

.clear-btn {
  background-color: #6c757d;
  margin-left: 0.5rem;
}

.clear-btn:hover {
  background-color: #5a6268;
}
</style>
