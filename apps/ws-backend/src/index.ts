import { WebSocketServer } from "ws";
import jwt, { JwtPayload } from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";

const wss = new WebSocketServer({ port: 9090 });

wss.on("connection", function connection(ws, request) {
  const url = request.url;
  if (!url) return;

  const qureyParams = new URLSearchParams(url.split("?")[1]);
  const token = qureyParams.get("token") || "";
  const decode = jwt.verify(token, JWT_SECRET);

  if (!decode || !(decode as JwtPayload).userId) {
    ws.close();
    return;
  }

  ws.on("message", function message(data) {
    ws.send("pong");
  });
});
