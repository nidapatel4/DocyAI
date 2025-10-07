const admin = require("firebase-admin");
const path = require("path");
const serviceAccount = require("./newdocuthinker.json"); // adjust path if needed

// Initialize Firebase
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "your-bucket-name.appspot.com", // replace with your bucket name
});

const bucket = admin.storage().bucket();

// Path to the file you want to upload
const localFilePath = path.join(__dirname, "test.txt");

// Upload the file
async function uploadFile() {
  try {
    await bucket.upload(localFilePath, {
      destination: "test-folder/test.txt", // path in the bucket
      metadata: {
        contentType: "text/plain",
      },
    });
    console.log("✅ File uploaded successfully!");
  } catch (error) {
    console.error("❌ Upload failed:", error);
  }
}

uploadFile();
