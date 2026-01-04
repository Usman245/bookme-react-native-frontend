import { createUser, signIn } from '@/types'
import { Account, Avatars, Client, Databases, ID, Query } from 'react-native-appwrite'

export const appwriteconfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1',
    platform: 'com.usman.foodordering',
    projectId: '68c55be5000ed4b75633',
    databaseId: '68c5616600240cce28fe',
    userCollectioId: 'users'
}

export const client = new Client()

client
    .setEndpoint(appwriteconfig.endpoint)
    .setProject(appwriteconfig.projectId)
    .setPlatform(appwriteconfig.platform)

export const account = new Account(client)
export const database = new Databases(client)
const avatars = new Avatars(client)

export const createuser = async ({ email, name, password }: createUser) => {
    console.log('request come')
    try {
        // Check if there's an active session and logout first
        try {
            await account.get()
            await account.deleteSession('current')
        } catch (error) {
            // No active session, continue
        }
        
        const newAccount = await account.create(
            ID.unique(),
            email,
            password,
            name
        )
        
        if (!newAccount) {
            throw new Error('Account not created')
        }
        
        await signin({ email, password })
        const avatarUrl = avatars.getInitialsURL(name)
        
        const newUser = await database.createDocument(
            appwriteconfig.databaseId,
            appwriteconfig.userCollectioId,
            ID.unique(),
            {
                accountId: newAccount.$id,
                email,
                name,
                avatar: avatarUrl
            }
        )
        
        return newUser
    } catch (error: any) {
        throw new Error(error.message || 'Failed to create user')
    }
}

export const signin = async ({ email, password }: signIn) => {
    try {
        // Check if there's an active session and logout first
        try {
            await account.get()
            await account.deleteSession('current')
        } catch (error) {
            // No active session, continue
        }
        
        const session = await account.createEmailPasswordSession(email, password)
        return session
    } catch (error: any) {
        throw new Error(error.message || 'Failed to sign in')
    }
}

export const getCurrentUser= async()=>{
    try{

        const currentAcount= await account.get()
        if(!currentAcount) throw Error;

        const currentUser= await database.listDocuments(appwriteconfig.databaseId, appwriteconfig.userCollectioId,[Query.equal('accountId',currentAcount.$id)])

        if(!currentUser) throw Error;
        return currentUser.documents[0]

    }catch(error){
throw new Error(error as string)
    }
    
}

export const logout = async () => {
    try {
        await account.deleteSession('current')
    } catch (error: any) {
        throw new Error(error.message || 'Failed to logout')
    }
}