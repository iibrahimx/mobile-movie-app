import { Client, Databases, ID, Query } from "react-native-appwrite";

// track the searches made by a user

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!;

// setup a new appwrite client - connect app to backend
const client = new Client()
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

// setup a database instance
const database = new Databases(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const result = await database.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: TABLE_ID,
      queries: [Query.equal("searchTerm", query)],
    });

    // check if a record of that search has already been stored
    if (result.documents.length > 0) {
      const existingMovie = result.documents[0];

      // if a document is found, increment the searchCount field
      await database.updateDocument({
        databaseId: DATABASE_ID,
        collectionId: TABLE_ID,
        documentId: existingMovie.$id,
        data: {
          count: existingMovie.count + 1,
        },
      });
    } else {
      // if no document is found, create a new document in Appwrite database with count = 1
      await database.createDocument(DATABASE_ID, TABLE_ID, ID.unique(), {
        searchTerm: query,
        movie_id: movie.id,
        count: 1,
        title: movie.title,
        poster_url: `https://tmdb.org/t/p/w500${movie.poster_path}`,
      });
    }
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export const getTrendingMovies = async (): Promise<
  TrendingMovie[] | undefined
> => {
  try {
    const result = await database.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: TABLE_ID,
      queries: [Query.limit(5), Query.orderDesc("count")],
    });

    return result.documents as unknown as TrendingMovie[];
  } catch (error) {
    console.log(error);
    return undefined;
  }
};
