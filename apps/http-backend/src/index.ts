import express from "express";
import { JWT_SECRET } from "@repo/backend-common/config";
import jwt from "jsonwebtoken";
import { middleware } from "./middleware";
import { createUserSchema } from "@repo/common/types";
const app = express();

app.use(express.json());

app.post("/signup", (req, res) => {
  const data = createUserSchema.parse(req.body);
  if (!data) {
    return res.json({ message: "Invalid data" });
  }

  res.json({});
});

app.post("/signin", (req, res) => {
  const userId = 1;
  const token = jwt.sign(
    {
      userId,
    },
    JWT_SECRET
  );

  res.json({ token });
});

app.post("/room", middleware, (req, res) => {
  res.json({ roomId: 232 });
});

const port = 8080;
app.listen(port, function () {
  console.log(`your app started at http://localhost:${port}`);
});
