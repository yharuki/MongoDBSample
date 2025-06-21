const express = require('express');
const { MongoClient } = require('mongodb');
const app = express();
const PORT = 3000;

// MongoDB接続情報
const url = 'mongodb://localhost:27017';
const dbName = 'sample_db'; // 必要に応じてDB名を変更してください
const collectionName = 'sample_collection';

app.set('view engine', 'ejs');

app.get('/', async (req, res) => {
  let client;
  try {
    client = await MongoClient.connect(url, { useUnifiedTopology: true });
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    const docs = await collection.find({}).toArray();
    res.render('index', { docs });
  } catch (err) {
    res.status(500).send('DB接続エラー: ' + err);
  } finally {
    if (client) client.close();
  }
});

app.listen(PORT, () => {
  console.log(`Server started: http://localhost:${PORT}`);
});
