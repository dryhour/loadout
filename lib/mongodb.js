import { MongoClient } from 'mongodb';
import { seedDb } from '../scripts/seed.js';

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const client = new MongoClient(uri);
let db;

export async function getDb() {
    if (!db) {
        await client.connect();
        db = client.db('loadout');
        await seedDb(db);
    }
    return db;
}