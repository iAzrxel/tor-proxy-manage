import { requestNewCircuit } from "./controlClient";

let lastRotation = 0;
const MIN_INTERVAL = 25000;

export async function rotateCircuit(): Promise<void> {
  const now = Date.now();

  if (now - lastRotation < MIN_INTERVAL) {
    console.log("esperando até trocar de circuito...");
    return;
  }

  console.log("trocando de circuito...");

  await requestNewCircuit();

  lastRotation = now;
}
