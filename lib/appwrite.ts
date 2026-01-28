import { Account, Client, Databases } from "appwrite";


export const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

export const databases = new Databases(client);
export const account = new Account(client); // ✅ THIS LINE FIXES EVERYTHING
export const DATABASE_ID =
  process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;

export const MOVIES_COLLECTION_ID =
  process.env.EXPO_PUBLIC_MOVIES_COLLECTION_ID!;



  export const SAVED_MOVIES_COLLECTION_ID =
  process.env.EXPO_PUBLIC_SAVED_MOVIES_COLLECTION_ID!;
