import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

const generateToken = (id) => {
  return jwt.sign(
    { id }, 
    config.jwtSecret, // put this in your .env file
    { expiresIn: "30d" } // token expiration time
  );
};

export default generateToken;
