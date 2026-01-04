import { Client, Databases, Query } from "react-native-appwrite";

export const appwriteconfig = {
  endpoint: 'https://cloud.appwrite.io/v1',
  platform: "com.usman.foodordering",
  projectId: '68c55be5000ed4b75633',
  databaseId: "68f095460014a02665dd",
  userCollectioId: "name",
};

export const client = new Client();

client
  .setEndpoint(appwriteconfig.endpoint!)
  .setProject(appwriteconfig.projectId!)
  .setPlatform(appwriteconfig.platform);

export const database = new Databases(client);

export type FoodItem = {
  $id: string;
  name: string;
  description?: string;
  category: string;
  picture?: string;
  price: number;
};



export type PaginatedResult<T> = {
  documents: T[];
  total: number;
}

export const getItems = async (search: string = "") => {
  try {
    // If search is empty, return all items
    if (!search.trim()) {
      const items = await database.listDocuments(
        appwriteconfig.databaseId,
        appwriteconfig.userCollectioId,
        [Query.limit(50)]
      );
      return items;
    }

    // Search with the provided term
    const items = await database.listDocuments(
      appwriteconfig.databaseId,
      appwriteconfig.userCollectioId,
      [Query.search("name", search), Query.limit(50)]
    );
    return items as unknown as PaginatedResult<FoodItem>;
  } catch (error) {
    console.error("Error fetching items:", error);console.log(error)
    return { documents: [], total: 0 };
  }
};

export const getItemsByCategory = async (
  category: "burgers" | "combo" | "pizza" | "fries",
  limit: number = 10,
  cursorAfterId?: string
): Promise<PaginatedResult<FoodItem>> => {
  try {
    console.log("[foodItems] getItemsByCategory: starting", {
      category,
      limit,
      cursorAfterId,
    });
    const queries = [
      Query.equal("category", category),
      Query.limit(limit),
    ] as string[];

    if (cursorAfterId) {
      queries.push(Query.cursorAfter(cursorAfterId));
    }

    const result = await database.listDocuments(
      appwriteconfig.databaseId,
      appwriteconfig.userCollectioId,
      queries
    );

   
    return result as unknown as PaginatedResult<FoodItem>;
  } catch (error) {
    console.error("[foodItems] getItemsByCategory: error", error);
    return { documents: [], total: 0 };
  }
};
