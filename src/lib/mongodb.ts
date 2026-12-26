import { MongoClient, type Db } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getMongoUri(): string {
  const rawUri = process.env.MONGODB_URI?.trim();
  if (!rawUri) {
    throw new Error("MONGODB_URI is not configured in environment variables.");
  }

  const password = process.env.MONGODB_PASSWORD;
  if (password) {
    const encodedPassword = encodeURIComponent(password);
    return rawUri
      .replace("<db_password>", encodedPassword)
      .replace("<password>", encodedPassword);
  }

  return rawUri;
}

function getClientPromise(): Promise<MongoClient> {
  if (!globalThis._mongoClientPromise) {
    const uri = getMongoUri();
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 10000,
    });

    globalThis._mongoClientPromise = client.connect().catch((error) => {
      // Reset cached promise so future requests can retry after a transient failure
      globalThis._mongoClientPromise = undefined;
      throw error;
    });
  }

  return globalThis._mongoClientPromise;
}

export async function getDatabase(): Promise<Db> {
  const client = await getClientPromise();
  const configuredDb = process.env.MONGODB_DB?.trim();
  return configuredDb ? client.db(configuredDb) : client.db();
}
