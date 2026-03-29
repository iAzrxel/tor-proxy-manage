import { IncomingMessage, ServerResponse } from "http";
import { forwardRequest } from "../tor/torClient";
import { rotateCircuit } from "../tor/circuitManager";

export async function handleRequest(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  if (!req.url) {
    res.writeHead(400);
    res.end("bad request: ta faltando a url amigo");
    return;
  }

  rotateCircuit();

  await forwardRequest(req, res);
}
