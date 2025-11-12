import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/user.js"
import ConnectDB from "./config/db.js"
import cors from "cors";


dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

const port = process.env.PORT || 5000

app.use("/api/users", userRoutes )

app.listen(port, () => {
    ConnectDB();
  console.log(`Example app listening on port http://localhost:${port}`);
});
