import http, { IncomingMessage, ServerResponse } from "http";
import { SocksProxyAgent } from "socks-proxy-agent";
import { Agent } from "http";
import dotenv from "dotenv";
dotenv.config();

const TOR_PROXY: string = process.env.TOR_KEY!;

export async function forwardRequest(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> {
  if (!req.url) {
    res.writeHead(400);
    res.end("url inválida");
    return;
  }

  let target: URL;

  try {
    target = new URL(req.url);
  } catch {
    res.writeHead(400);
    res.end("formato invalido de url");
    return;
  }

  const agent = new SocksProxyAgent(TOR_PROXY) as unknown as Agent;

  const options: http.RequestOptions = {
    hostname: target.hostname,
    port: target.port ? Number(target.port) : 80,
    path: target.pathname + target.search,
    method: req.method,
    headers: {
      ...req.headers,
      connection: "close",
    },
    agent,
  };

  const proxyReq = http.request(options, (proxyRes) => {
    if (!proxyRes.statusCode || !proxyRes.headers) {
      res.writeHead(500);
      res.end("response invalida do target");
      return;
    }

    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res);
  });

  proxyReq.on("error", (err: Error) => {
    console.error("erro no Tor:", err.message);
    res.writeHead(500);
    res.end("proxy error");
  });

  req.pipe(proxyReq);
}
