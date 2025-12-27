// このスクリプトは sample_collection にサンプルデータを10件追加します
const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const dbName = 'sample_db';
const collectionName = 'sample_collection';

const sampleData = [
  { 氏名: '田中 太郎', 性別: '男性', 年齢: 8, 誕生日: '2017-05-12', 住所: '石川県金沢市' },
  { 氏名: '佐藤 花子', 性別: '女性', 年齢: 17, 誕生日: '2008-11-03', 住所: '富山県富山市' },
  { 氏名: '鈴木 次郎', 性別: '男性', 年齢: 25, 誕生日: '1999-02-20', 住所: '福井県福井市' },
  { 氏名: '高橋 美咲', 性別: '女性', 年齢: 36, 誕生日: '1989-07-15', 住所: '新潟県新潟市' },
  { 氏名: '中村 健', 性別: '男性', 年齢: 45, 誕生日: '1980-09-30', 住所: '石川県小松市' },
  { 氏名: '小林 直子', 性別: '女性', 年齢: 58, 誕生日: '1967-12-01', 住所: '東京都世田谷区' },
  { 氏名: '山本 大輔', 性別: '男性', 年齢: 67, 誕生日: '1958-03-22', 住所: '富山県高岡市' },
  { 氏名: '加藤 さゆり', 性別: '女性', 年齢: 74, 誕生日: '1951-08-09', 住所: '大阪府大阪市' },
  { 氏名: '松本 剛', 性別: '男性', 年齢: 82, 誕生日: '1943-01-17', 住所: '福井県敦賀市' },
  { 氏名: '斎藤 由美', 性別: '女性', 年齢: 90, 誕生日: '1935-04-28', 住所: '石川県七尾市' }
];

(async () => {
  const client = new MongoClient(url, { useUnifiedTopology: true });
  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    const result = await collection.insertMany(sampleData);
    console.log(`${result.insertedCount}件のデータを追加しました。`);
  } catch (err) {
    console.error('挿入エラー:', err);
  } finally {
    await client.close();
  }
})();
