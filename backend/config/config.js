import dotenv from 'dotenv';
dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  mongoURI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern-blog',
  jwtSecret: process.env.JWT_SECRET || 'supersecretkey',
  nodeEnv: process.env.NODE_ENV || 'development',
};

export default config;
