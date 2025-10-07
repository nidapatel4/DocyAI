const mongoose = require("mongoose");

const MONGO_URI = "mongodb://localhost:27017/docuthinker";

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("✅ MongoDB connected successfully!");
  return mongoose.connection.db.listCollections().toArray();
})
.then((collections) => {
  console.log("Collections in 'docuthinker':", collections);
  process.exit(0);
})
.catch((err) => {
  console.error("❌ MongoDB connection error:", err);
  process.exit(1);
});
