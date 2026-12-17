import { test, expect } from '@playwright/test';

test.describe('Happy Path: Buscar → Resultado → Receta → Timer → Favorito', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Esperar a que cargue el catálogo (el buscador aparece cuando hay ingredientes)
    await expect(page.locator('#buscador-ingredientes')).toBeVisible({ timeout: 15000 });
  });

  test('flujo completo: marcar ingredientes, buscar, ver receta, iniciar timer, marcar favorito', async ({ page }) => {
    // ── 1. Pantalla de inicio: marcar ingredientes ──
    // Buscar "huevo" y seleccionarlo
    await page.fill('#buscador-ingredientes', 'huevo');
    await page.waitForSelector('#sugerencias-heladera [role="option"]', { timeout: 5000 });
    await page.click('#sugerencias-heladera [role="option"]:first-child');
    await expect(page.locator('button:has-text("Huevos")')).toBeVisible();

    // Buscar "papa" y seleccionarla
    await page.fill('#buscador-ingredientes', 'papa');
    await page.waitForSelector('#sugerencias-heladera [role="option"]', { timeout: 5000 });
    await page.click('#sugerencias-heladera [role="option"]:first-child');
    await expect(page.locator('button:has-text("Papa")')).toBeVisible();

    // ── 2. Ir a resultados ──
    await page.click('button:has-text("Buscar qué puedo cocinar")');
    await expect(page).toHaveURL(/\/resultados\?ingredientes=/);

    // ── 3. Pantalla de resultados: verificar que aparece la tortilla ──
    await expect(page.locator('h1:has-text("Lo que podés cocinar")')).toBeVisible();
    // La tortilla debería estar en los resultados (usa huevo y papa)
    const tarjetaTortilla = page.locator('article').filter({ hasText: 'Tortilla' });
    await expect(tarjetaTortilla).toBeVisible();

    // Verificar nivel de coincidencia (debería ser "falta_uno" o "falta_dos" según lo que falte)
    await expect(tarjetaTortilla.locator('text=/falta|tenés/').first()).toBeVisible();

    // ── 4. Entrar a la receta ──
    await tarjetaTortilla.locator('a').first().click();
    await expect(page).toHaveURL(/\/receta\//);

    // ── 5. Pantalla de receta / Modo Cocina ──
    await expect(page.locator('h1:has-text("Tortilla")')).toBeVisible();

    // Verificar sección de ingredientes
    await expect(page.locator('h2:has-text("Ingredientes")')).toBeVisible();
    const ingredientesSection = page.locator('section').filter({ has: page.locator('h2:has-text("Ingredientes")') });
    await expect(ingredientesSection.locator('text=Huevos').first()).toBeVisible();
    await expect(ingredientesSection.locator('text=Papa').first()).toBeVisible();

    // Verificar sección de pasos
    await expect(page.locator('h2:has-text("Paso a paso")')).toBeVisible();
    await expect(page.locator('ol li').first()).toBeVisible();

    // ── 6. Iniciar un cronómetro (primer paso que tenga tiempo) ──
    const botonCronometro = page.locator('button:has-text("Cronómetro de")').first();
    if (await botonCronometro.isVisible()) {
      await botonCronometro.click();

      // Verificar que aparece la barra de timers
      await expect(page.locator('text=/Paso \\d+ — Tortilla/')).toBeVisible({ timeout: 5000 });

      // El timer debería estar corriendo (buscar la barra de timers)
      await expect(page.locator('text=/Paso \\d+ — Tortilla/')).toBeVisible({ timeout: 5000 });
    }

    // ── 7. Marcar como favorito ──
    const favButton = page.locator('button[aria-label*="favorito" i]').first();
    if (await favButton.isVisible()) {
      await favButton.click();
      await expect(favButton).toHaveAttribute('aria-pressed', 'true');
    }

    // ── 8. Volver a resultados y verificar que persiste el favorito ──
    await page.click('a:has-text("Volver a resultados")');
    await expect(page).toHaveURL(/\/resultados\?/);

    // Ir a favoritos
    await page.goto('/favoritos');
    await expect(page.locator('a:has-text("Tortilla de papas")')).toBeVisible();
  });
});

test.describe('Sin resultados: degradación graceful', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#buscador-ingredientes')).toBeVisible({ timeout: 15000 });
  });

  test('ingrediente que no existe muestra opciones de salida', async ({ page }) => {
    // Ir directo a resultados con query manual (ingrediente que no matchea nada)
    await page.goto('/resultados?ingredientes=ingrediente-inventado-xyz');

    // Debe mostrar mensaje de sin resultados + opciones de salida
    await expect(page.locator('text=/Ninguna receta usa lo que marcaste|No encontré recetas/').first()).toBeVisible();

    // Debe mostrar "Sorprendeme" como última salida
    await expect(page.locator('a:has-text("Sorprendeme")').first()).toBeVisible();

    // Debe mostrar opciones de compra o quitar filtros
    await expect(page.locator('text=/Si comprás/').first()).toBeVisible();
  });
});

test.describe('Modo Indeciso (Sorprendeme)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#buscador-ingredientes')).toBeVisible({ timeout: 15000 });
  });

  test('botón Sorprendeme muestra 3 recetas rápidas y fáciles', async ({ page }) => {
    await page.click('button:has-text("Sorprendeme")');
    await expect(page).toHaveURL(/\/resultados\?modo=indeciso/);

    await expect(page.locator('h1:has-text("Tres ideas para hoy")')).toBeVisible();

    // Debe haber máximo 3 tarjetas
    const tarjetas = page.locator('article');
    const count = await tarjetas.count();
    expect(count).toBeLessThanOrEqual(3);

    // Todas deben ser dificultad "cero_cocina" o "facil" y tiempo bajo
    const tiempos = await page.locator('text=/\\d+ min/').allTextContents();
    for (const t of tiempos) {
      const min = parseInt(t.match(/(\d+)/)?.[1] || '999');
      expect(min).toBeLessThanOrEqual(45); // razonable para "rápidas"
    }
  });
});

test.describe('Persistencia localStorage', () => {
  test('heladera y restricciones persisten al recargar', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#buscador-ingredientes')).toBeVisible({ timeout: 15000 });

    // Marcar huevo
    await page.fill('#buscador-ingredientes', 'huevo');
    await page.waitForSelector('#sugerencias-heladera [role="option"]', { timeout: 5000 });
    await page.click('#sugerencias-heladera [role="option"]:first-child');
    await expect(page.locator('button:has-text("Huevos")')).toBeVisible();

    // Activar restricción vegetariano
    await page.click('button:has-text("Vegetariano")');
    await expect(page.locator('button:has-text("Vegetariano")')).toHaveAttribute('aria-pressed', 'true');

    // Recargar
    await page.reload();
    await expect(page.locator('#buscador-ingredientes')).toBeVisible({ timeout: 15000 });

    // Verificar que persisten
    await expect(page.locator('button:has-text("Huevos")')).toBeVisible();
    await expect(page.locator('button:has-text("Vegetariano")')).toHaveAttribute('aria-pressed', 'true');
  });
});