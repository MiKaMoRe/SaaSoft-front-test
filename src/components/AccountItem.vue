<template>
  <div
    class="account-item bg-white rounded-lg shadow-sm border border-gray-200 p-2 mb-3 transition-all hover:shadow-md"
  >
    <div class="hidden md:grid md:grid-cols-12 gap-4 items-start">
      <div class="md:col-span-3 h-full flex items-center">
        <InputText
          v-model="localTagsString"
          class="w-full"
          placeholder="Введите метки через ;"
          :maxlength="50"
          @blur="handleTagsBlur"
        />
      </div>

      <div class="md:col-span-2">
        <Dropdown
          v-model="localAccount.type"
          :options="accountTypes"
          class="w-full"
          @change="handleTypeChange"
        />
      </div>

      <div class="md:col-span-3 h-full flex items-center relative">
        <InputText
          v-model="localAccount.login"
          :class="['w-full', { 'p-invalid': errors.login }]"
          placeholder="Значение"
          :maxlength="100"
          @blur="handleLoginBlur"
        />
        <small
          v-if="errors.login"
          class="text-red-500 text-xs -bottom-1 block absolute"
        >
          {{ errors.login }}
        </small>
      </div>

      <div
        class="md:col-span-3 h-full flex flex-col justify-center relative"
        v-if="localAccount.type === 'Локальная'"
      >
        <Password
          v-model="localAccount.password"
          :class="['w-full', { 'p-invalid': errors.password }]"
          :inputClass="['w-full', { 'p-invalid': errors.password }]"
          placeholder="••••••"
          :maxlength="100"
          :feedback="false"
          toggleMask
          @blur="handlePasswordBlur"
        />
        <small
          v-if="errors.password"
          class="text-red-500 text-xs -bottom-1 block absolute"
        >
          {{ errors.password }}
        </small>
      </div>

      <div class="md:col-span-3" v-else></div>

      <div class="md:col-span-1 flex items-center justify-center">
        <Button
          icon="pi pi-trash"
          severity="danger"
          text
          rounded
          @click="handleDelete"
          aria-label="Удалить"
        />
      </div>
    </div>

    <div class="md:hidden space-y-4">
      <div class="form-field">
        <label class="block text-sm font-medium text-gray-700 mb-1.5">
          Метка
        </label>
        <InputText
          v-model="localTagsString"
          class="w-full"
          placeholder="Введите метки через ;"
          :maxlength="50"
          @blur="handleTagsBlur"
        />
      </div>

      <div class="form-field">
        <label class="block text-sm font-medium text-gray-700 mb-1.5">
          Тип записи
        </label>
        <Dropdown
          v-model="localAccount.type"
          :options="accountTypes"
          class="w-full"
          @change="handleTypeChange"
        />
      </div>

      <div class="form-field">
        <label class="block text-sm font-medium text-gray-700 mb-1.5">
          Логин <span class="text-red-500">*</span>
        </label>
        <InputText
          v-model="localAccount.login"
          :class="['w-full', { 'p-invalid': errors.login }]"
          placeholder="Значение"
          :maxlength="100"
          @blur="handleLoginBlur"
        />
        <small v-if="errors.login" class="text-red-500 text-xs mt-1 block">
          Поле обязательно для заполнения
        </small>
      </div>

      <div class="form-field" v-if="localAccount.type === 'Локальная'">
        <label class="block text-sm font-medium text-gray-700 mb-1.5">
          Пароль <span class="text-red-500">*</span>
        </label>
        <div class="password-wrapper">
          <Password
            v-model="localAccount.password"
            :class="['w-full password-field', { 'p-invalid': errors.password }]"
            :inputClass="['w-full', { 'p-invalid': errors.password }]"
            placeholder="••••••"
            :maxlength="100"
            :feedback="false"
            toggleMask
            @blur="handlePasswordBlur"
          />
        </div>
        <small v-if="errors.password" class="text-red-500 text-xs mt-1 block">
          Поле обязательно для заполнения
        </small>
      </div>

      <div class="flex justify-end pt-2">
        <Button
          icon="pi pi-trash"
          label="Удалить"
          severity="danger"
          outlined
          @click="handleDelete"
          aria-label="Удалить"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import InputText from "primevue/inputtext";
import Dropdown from "primevue/dropdown";
import Password from "primevue/password";
import Button from "primevue/button";
import { useAccountsStore } from "@/stores/accounts";
import type { Account, AccountType, ValidationErrors } from "@/types/account";

interface Props {
  account: Account;
}

const props = defineProps<Props>();
const store = useAccountsStore();

const accountTypes: AccountType[] = ["Локальная", "LDAP"];

const localAccount = ref<Account>({ ...props.account });
const localTagsString = ref(store.tagsToString(props.account.tags));
const errors = ref<ValidationErrors>({});

watch(
  () => props.account,
  (newAccount) => {
    localAccount.value = { ...newAccount };
    localTagsString.value = store.tagsToString(newAccount.tags);
  },
  { deep: true },
);

const handleTagsBlur = () => {
  const tags = store.parseTagsFromString(localTagsString.value);
  localAccount.value.tags = tags;
  validateAndSave();
};

const handleTypeChange = () => {
  if (localAccount.value.type === "LDAP") {
    localAccount.value.password = null;
    errors.value.password = null;
  } else {
    if (localAccount.value.password === null) {
      localAccount.value.password = "";
    }
  }
  saveAccount();
};

const handleLoginBlur = () => {
  validateAndSave();
};

const handlePasswordBlur = () => {
  validateAndSave();
};

const validateAndSave = () => {
  errors.value = {};

  if (!localAccount.value.login || localAccount.value.login.trim() === "") {
    errors.value.login = "Логин обязательное поле";
  }

  if (localAccount.value.type === "Локальная") {
    if (
      !localAccount.value.password ||
      localAccount.value.password.trim() === ""
    ) {
      errors.value.password = "Пароль обязательное поле";
    }
  }

  if (Object.keys(errors.value).length === 0) {
    saveAccount();
  }
};

const saveAccount = () => {
  store.updateAccount(props.account.id, localAccount.value);
};

const handleDelete = () => {
  store.deleteAccount(props.account.id);
};
</script>

<style scoped>
.account-item {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.password-wrapper :deep(.p-password) {
  width: 100%;
  display: block;
}

.password-wrapper :deep(.p-password-input) {
  width: 100%;
  padding-right: 3rem;
}

.password-wrapper :deep(.p-password > .p-input-icon-right) {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.password-wrapper :deep(.p-password > button) {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  color: #6b7280;
}

.password-wrapper :deep(.p-password > button:hover) {
  color: #374151;
}

:deep(.p-invalid) {
  border-color: #ef4444 !important;
}

:deep(.p-invalid:focus) {
  border-color: #ef4444 !important;
  box-shadow: 0 0 0 0.2rem rgba(239, 68, 68, 0.25) !important;
}
</style>
