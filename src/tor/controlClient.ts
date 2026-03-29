import net from "net";

export function requestNewCircuit(): Promise<void> {
  return new Promise((resolve, reject) => {
    const socket = net.connect(9051, "127.0.0.1");

    socket.on("connect", () => {
      socket.write('AUTHENTICATE ""\r\n');
      socket.write("SIGNAL NEWNYM\r\n");
      socket.write("QUIT\r\n");
    });

    socket.on("data", (data) => {
      const response = data.toString();

      if (response.includes("250 OK")) {
        resolve();
      }
    });

    socket.on("error", reject);
  });
}
