/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
// Mock Supabase server ya no es necesario con el modo mock en datos.ts
// const { startMockSupabaseServer, stopMockSupabaseServer } = require('./mock-supabase-server.cjs');

let mockServer = null;

module.exports = async function globalSetup() {
  console.log('[Global Setup] Configurando entorno de tests E2E...');
  
  // 1. Configurar variable de entorno para activar modo mock en datos.ts
  process.env.E2E_TEST_MOCK = '1';
  console.log('[Global Setup] E2E_TEST_MOCK=1 activado');
  
  // 2. Crear .env.local ANTES de que inicie el webServer (Next.js)
  // __dirname = tests/e2e/mocks, subir 3 niveles para llegar a la raíz del proyecto
  const envPath = path.join(__dirname, '..', '..', '..', '.env.local');
  const envContent = `NEXT_PUBLIC_SUPABASE_URL=http://localhost:4000
NEXT_PUBLIC_SUPABASE_ANON_KEY=mock-anon-key-for-testing
`;
  fs.writeFileSync(envPath, envContent);
  console.log('[Global Setup] .env.local creado en', envPath);
  
  // Guardar referencia global para teardown
  global.__MOCK_SERVER__ = mockServer;
  
  return async () => {
    // Teardown: limpiar .env.local y detener mock server
    console.log('[Global Teardown] Limpiando...');
    const teardownEnvPath = path.join(__dirname, '..', '..', '..', '.env.local');
    if (fs.existsSync(teardownEnvPath)) {
      fs.unlinkSync(teardownEnvPath);
      console.log('[Global Teardown] .env.local eliminado');
    }
    if (mockServer) {
      // await stopMockSupabaseServer(mockServer);
    }
  };
};