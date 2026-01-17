export const appwriteConfig = {
    endpointUrl: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!,
    projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT!,
    databaseId: process.env.NEXT_PUBLIC_APPWRITE_DATABASE!,
// Change this line to match your .env.local key exactly
userCollectionId: process.env.NEXT_PUBLIC_APPWRITE_USER_COLLECTION!,
filesCollectionId: process.env.NEXT_PUBLIC_APPWRITE_FILES_COLLECTION || "files",
bucketId: process.env.NEXT_PUBLIC_APPWRITE_BUCKET!,
// Change this to match the .env.local name
secretKey: process.env.NEXT_APPWRITE_SECRET!,}