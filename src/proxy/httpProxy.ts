import http, { IncomingMessage, ServerResponse } from "http";
import { handleRequest } from "../core/router";
import { handleConnect } from "./httpsTunnel";

export function startProxy(port: number): void {
  const server = http.createServer(
    async (req: IncomingMessage, res: ServerResponse) => {
      try {
        await handleRequest(req, res);
      } catch (error) {
        console.error("erro no proxy:", error);
        res.writeHead(500);
        res.end("servidor deu pau! :(");
      }
    },
  );

  server.on("connect", handleConnect);

  server.listen(port, () => {
    console.log(`proxy rodando em http://localhost:${port}`);
  });
}
