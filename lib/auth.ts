import { account } from "./appwrite";

/* SIGN UP */
export const signUp = async (
  email: string,
  password: string,
  name: string
) => {
  return account.create("unique()", email, password, name);
};

/* LOGIN */
export const login = async (email: string, password: string) => {
  return account.createEmailPasswordSession(email, password);
};

/* LOGOUT */
export const logout = async () => {
  return account.deleteSession("current");
};

/* GET CURRENT USER */
export const getCurrentUser = async () => {
  try {
    return await account.get();
  } catch {
    return null;
  }
};
