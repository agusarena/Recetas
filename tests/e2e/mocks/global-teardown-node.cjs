// El teardown se maneja en la función retornada por globalSetup
// Este archivo existe solo para satisfacer la configuración de Playwright
module.exports = async function globalTeardown() {
  console.log('[Global Teardown] Completado (limpieza en globalSetup)');
};