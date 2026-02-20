//Go to mongodb website
//Create a free cluster
//Create a user
//Get the conection string
// Install the mongo db compass
//Create a database
//Install mongodb package
//Create a connection from code
//Documents CRUD - Create,Read,Update and Delete

const { MongoClient } = require("mongodb");

const url =
  "mongodb+srv://namastedev:aMUkbwjqweU5gm9X@namastenode.e0qkoeu.mongodb.net/";

const client = new MongoClient(url);
const dbName = "HelloWorld";

async function main() {
  await client.connect();
  console.log("connected Successfully");
  const db = client.db(dbName);
  const collection = db.collection("User");

  const data = {
    firstName: "Krishnavi",
    lastName: "Dixit",
    cell: "9456252462",
    city: "Gwalior",
  };

  // const insertResult = await collection.insertMany([data]);

  const findResult = await collection.find({}).toArray();
  const count = await collection.countDocuments({});
  const result = await collection.find({ firstName: "Krishnavi" }).toArray();
  console.log("find result", findResult, count, result);

  //find  all documents with a filter of firstname: Krishnavi
  return "done";
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());
