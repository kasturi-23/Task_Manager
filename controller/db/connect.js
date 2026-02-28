const mongoose = require("mongoose");
const connectDB = async (url) => {
  try {
    await mongoose.connect(url, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("connected to db");
  } catch (err) {
    console.log("DB Connection Error:", err.message);
    // Retry connection after 5 seconds
    setTimeout(() => connectDB(url), 5000);
  }
};
module.exports = connectDB;
