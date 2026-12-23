process.env.NODE_ENV = "test";
process.env.MONGODB_URI = "mongodb://127.0.0.1:27017/linkvault_test";
process.env.JWT_SECRET =
  "linkvault_test_secret_key_must_be_at_least_32_chars";
process.env.CLIENT_URL = "http://localhost:5173";