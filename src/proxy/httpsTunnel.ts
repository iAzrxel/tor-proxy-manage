import net from "net";
import { SocksClient } from "socks";
import dotenv from "dotenv";
dotenv.config();

const TOR_HOST = process.env.TOR_HOST;
const TOR_PORT: number = Number(process.env.TOR_PORT);

export async function handleConnect(
  req: any,
  clientSocket: net.Socket,
  head: Buffer,
) {
  const [host, portStr] = req.url.split(":");
  const port = Number(portStr) || 443;

  try {
    const { socket } = await SocksClient.createConnection({
      proxy: {
        host: TOR_HOST,
        port: TOR_PORT,
        type: 5,
      },
      command: "connect",
      destination: {
        host,
        port,
      },
    });

    clientSocket.write("HTTP/1.1 200 Connection Established\r\n\r\n");

    if (head.length) {
      socket.write(head);
    }

    socket.pipe(clientSocket);
    clientSocket.pipe(socket);
  } catch (err) {
    console.error("Erro CONNECT:", err);
    clientSocket.end();
  }
}
