// このスクリプトは sample_collection から直前に追加したサンプルデータ10件を削除します
const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const dbName = 'sample_db';
const collectionName = 'sample_collection';

const sampleNames = [
  '田中 太郎',
  '佐藤 花子',
  '鈴木 次郎',
  '高橋 美咲',
  '中村 健',
  '小林 直子',
  '山本 大輔',
  '加藤 さゆり',
  '松本 剛',
  '斎藤 由美'
];

(async () => {
  const client = new MongoClient(url);
  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    const result = await collection.deleteMany({ 氏名: { $in: sampleNames } });
    console.log(`${result.deletedCount}件のデータを削除しました。`);
  } catch (err) {
    console.error('削除エラー:', err);
  } finally {
    await client.close();
  }
})();
