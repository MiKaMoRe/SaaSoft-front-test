import { defineStore } from "pinia";
import type { Account, Tag } from "@/types/account";

interface AccountsState {
  accounts: Account[];
}

export const useAccountsStore = defineStore("accounts", {
  state: (): AccountsState => ({
    accounts: [],
  }),

  getters: {
    getAccountById: (state) => (id: string) => {
      return state.accounts.find((account) => account.id === id);
    },
  },

  actions: {
    addAccount() {
      const newAccount: Account = {
        id: Date.now().toString() + Math.random().toString(36).slice(2, 11),
        tags: [],
        type: "Локальная",
        login: "",
        password: "",
      };
      this.accounts.push(newAccount);
    },

    updateAccount(id: string, updates: Partial<Account>) {
      const index = this.accounts.findIndex((account) => account.id === id);
      if (index !== -1) {
        this.accounts[index] = { ...this.accounts[index], ...updates };
        this.saveToLocalStorage();
      }
    },

    deleteAccount(id: string) {
      const index = this.accounts.findIndex((account) => account.id === id);
      if (index !== -1) {
        this.accounts.splice(index, 1);
        this.saveToLocalStorage();
      }
    },

    parseTagsFromString(tagsString: string): Tag[] {
      if (!tagsString.trim()) return [];

      return tagsString
        .split(";")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0)
        .map((tag) => ({ text: tag }));
    },

    tagsToString(tags: Tag[]): string {
      return tags.map((tag) => tag.text).join("; ");
    },

    validateAccount(account: Account): boolean {
      if (!account.login || account.login.trim() === "") {
        return false;
      }

      if (
        account.type === "Локальная" &&
        (!account.password || account.password.trim() === "")
      ) {
        return false;
      }

      return true;
    },

    saveToLocalStorage() {
      localStorage.setItem("accounts", JSON.stringify(this.accounts));
    },

    loadFromLocalStorage() {
      const stored = localStorage.getItem("accounts");
      if (stored) {
        try {
          this.accounts = JSON.parse(stored);
        } catch (e) {
          console.error("Failed to parse accounts from localStorage:", e);
        }
      }
    },
  },
});
