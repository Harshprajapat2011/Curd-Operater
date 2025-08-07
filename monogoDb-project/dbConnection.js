const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);
const dbName = 'myProject';

let dbConnection = async () => {
  await client.connect();
  let db = await client.db(dbName);
  return db;
}

module.exports = { dbConnection }