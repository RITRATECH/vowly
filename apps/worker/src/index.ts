const workerName = 'vowly-worker';

console.log(`${workerName} starting...`);

const shutdown = (signal: string): void => {
  console.log(`${workerName} received ${signal}. Shutting down...`);
  process.exit(0);
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

console.log(`${workerName} is ready.`);
