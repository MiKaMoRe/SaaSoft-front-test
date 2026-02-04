<template>
  <div id="app" class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
    <div class="container mx-auto px-4 py-8 max-w-7xl">
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <AccountsList />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import AccountsList from './components/AccountsList.vue';
</script>

<style>
#app {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
