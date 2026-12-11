import { app } from './app.js';
import { env } from './config/env.js';
import { prisma } from './config/prisma.js';

const server = app.listen(env.PORT, () => {
  console.log(`===============================================`);
  console.log(`🚀 SkillSwap Backend running on port ${env.PORT}`);
  console.log(`📡 Base URL: http://localhost:${env.PORT}/api/v1`);
  console.log(`🌐 Permitted Client: ${env.CLIENT_URL}`);
  console.log(`⚡ Environment: ${env.NODE_ENV}`);
  console.log(`===============================================`);
});

// Graceful Shutdown
async function shutdown(signal: string) {
  console.log(`\n🛑 Received ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    try {
      await prisma.$disconnect();
      console.log('✅ Database connections closed. Process terminating.');
      process.exit(0);
    } catch (err) {
      console.error('Error during database disconnect:', err);
      process.exit(1);
    }
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
