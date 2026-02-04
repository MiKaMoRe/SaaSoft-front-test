export interface Tag {
  text: string;
}

export type AccountType = "Локальная" | "LDAP";

export interface Account {
  id: string;
  tags: Tag[];
  type: AccountType;
  login: string;
  password: string | null;
}

export interface ValidationErrors {
  login?: string | null;
  password?: string | null;
}
