// Assignment 13: Server <-> Client Communication via TCP
import { createConnection } from 'node:net';
import { createInterface } from 'node:readline';

// Server address provided in class (can be overridden: node tcp-client.ts <host> <port>)
const HOST: string = process.argv[2] ?? 'localhost';
const PORT: number = Number(process.argv[3] ?? 3000);

const client = createConnection({ host: HOST, port: PORT }, () => {
  console.log(`Connected to ${HOST}:${PORT}. Type a message and press Enter (Ctrl+C to quit).`);

  const input = createInterface({ input: process.stdin });

  input.on('line', (line: string) => {
    client.write(line + '\n');
  });
});

client.on('data', (data: Buffer) => {
  console.log(data.toString());
});

client.on('error', (error: Error) => {
  console.error('Connection error:', error.message || (error as NodeJS.ErrnoException).code);
  process.exit(1);
});

client.on('close', () => {
  console.log('Connection closed.');
  process.exit(0);
});
