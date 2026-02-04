<template>
  <div class="accounts-list-container">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold text-gray-800">Учетные записи</h2>
      <Button
        icon="pi pi-plus"
        label=""
        rounded
        severity="success"
        @click="handleAddAccount"
        aria-label="Добавить учетную запись"
        class="add-button"
      />
    </div>

    <div class="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
      <div class="flex items-start">
        <div class="flex-shrink-0">
          <i class="pi pi-info-circle text-blue-500 text-xl"></i>
        </div>
        <div class="ml-3">
          <p class="text-sm text-blue-700">
            Для указания нескольких меток для одной пары логин/пароль
            используйте разделитель <strong>;</strong>
          </p>
        </div>
      </div>
    </div>

    <div class="hidden md:grid md:grid-cols-12 gap-4 mb-3 px-4">
      <div class="md:col-span-3">
        <span class="text-sm font-semibold text-gray-600">Метки</span>
      </div>
      <div class="md:col-span-2">
        <span class="text-sm font-semibold text-gray-600">Тип записи</span>
      </div>
      <div class="md:col-span-3">
        <span class="text-sm font-semibold text-gray-600">Логин</span>
      </div>
      <div class="md:col-span-3">
        <span class="text-sm font-semibold text-gray-600">Пароль</span>
      </div>
      <div class="md:col-span-1"></div>
    </div>

    <div v-if="store.accounts.length > 0" class="accounts-list">
      <AccountItem
        v-for="account in store.accounts"
        :key="account.id"
        :account="account"
      />
    </div>

    <div
      v-else
      class="empty-state text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300"
    >
      <i class="pi pi-users text-6xl text-gray-400 mb-4"></i>
      <p class="text-gray-500 text-lg mb-2">Нет учетных записей</p>
      <p class="text-gray-400 text-sm">
        Нажмите кнопку "+" чтобы добавить первую запись
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import Button from "primevue/button";
import AccountItem from "./AccountItem.vue";
import { useAccountsStore } from "@/stores/accounts";

const store = useAccountsStore();

const handleAddAccount = () => {
  store.addAccount();
};

onMounted(() => {
  store.loadFromLocalStorage();
});
</script>

<style scoped>
.accounts-list-container {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.add-button {
  transition: transform 0.2s ease;
}

.add-button:hover {
  transform: scale(1.1);
}

.empty-state {
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
}
</style>
