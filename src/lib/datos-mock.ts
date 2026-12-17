/**
 * Datos mock para tests E2E - SIN cache de Next.js
 * Se usa cuando process.env.E2E_TEST_MOCK === '1'
 */
import type {
  Ingrediente,
  RecetaConIngredientes,
} from "@/types";

// ─────────────────────────────────────────────────────────────────────────────
// Mock Data
// ─────────────────────────────────────────────────────────────────────────────

const MOCK_INGREDIENTES: Ingrediente[] = [
  { id: 'ing-papa', nombre: 'Papa', categoria: 'verduras', es_basico: false, alergenos: [] },
  { id: 'ing-huevo', nombre: 'Huevos', categoria: 'proteinas', es_basico: false, alergenos: ['huevo'] },
  { id: 'ing-cebolla', nombre: 'Cebolla', categoria: 'verduras', es_basico: false, alergenos: [] },
  { id: 'ing-sal', nombre: 'Sal', categoria: 'condimentos', es_basico: true, alergenos: [] },
  { id: 'ing-queso', nombre: 'Queso rallado', categoria: 'lacteos', es_basico: false, alergenos: ['lactosa'] },
  { id: 'ing-queso-cremoso', nombre: 'Queso cremoso', categoria: 'lacteos', es_basico: false, alergenos: ['lactosa'] },
  { id: 'ing-pan', nombre: 'Pan', categoria: 'panaderia', es_basico: false, alergenos: ['gluten'] },
  { id: 'ing-palta', nombre: 'Palta', categoria: 'frutas', es_basico: false, alergenos: [] },
  { id: 'ing-tomate', nombre: 'Tomate', categoria: 'verduras', es_basico: false, alergenos: [] },
  { id: 'ing-atun', nombre: 'Atún', categoria: 'proteinas', es_basico: false, alergenos: ['pescado'] },
  { id: 'ing-arroz', nombre: 'Arroz', categoria: 'cereales', es_basico: false, alergenos: [] },
  { id: 'ing-pollo', nombre: 'Pollo', categoria: 'proteinas', es_basico: false, alergenos: [] },
  { id: 'ing-morron', nombre: 'Morrón', categoria: 'verduras', es_basico: false, alergenos: [] },
  { id: 'ing-zanahoria', nombre: 'Zanahoria', categoria: 'verduras', es_basico: false, alergenos: [] },
];

const MOCK_RECETAS: RecetaConIngredientes[] = [
  {
    id: 'rec-tortilla',
    titulo: 'Tortilla de papas',
    descripcion_corta: 'Clásica tortilla española, perfecta para cualquier momento.',
    categoria: 'salado',
    tiempo_minutos: 30,
    dificultad: 'facil',
    porciones_base: 4,
    pasos: [
      { orden: 1, texto: 'Pelar y cortar las papas en cubos pequeños.', tiempo_segundos: 300 },
      { orden: 2, texto: 'Picar la cebolla en cubos chicos.', tiempo_segundos: 120 },
      { orden: 3, texto: 'Freír papas y cebolla en aceite abundante hasta dorar.', tiempo_segundos: 900 },
      { orden: 4, texto: 'Batir los huevos con sal y mezclar con las papas.', tiempo_segundos: 60 },
      { orden: 5, texto: 'Cocinar la tortilla a fuego medio-bajo, dar vuelta con un plato.', tiempo_segundos: 600 },
    ],
    tip_principiante: 'Usá una sartén antiadherente y no tengas miedo de darla vuelta con un plato grande.',
    etiquetas_dieta: ['vegetariano', 'sin_tacc', 'sin_lactosa', 'sin_frutos_secos'],
    macros_generales: { calorias: 280, perfil: 'balanceado', proteinas: 12, carbohidratos: 25, grasas: 15 },
    imagen_url: '/recetas/tortilla.webp',
    ingredientes: [
      { receta_id: 'rec-tortilla', ingrediente_id: 'ing-papa', cantidad_base: 600, unidad: 'g', texto_principiante: '3 papas medianas', es_opcional: false, es_principal: true, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-papa')! },
      { receta_id: 'rec-tortilla', ingrediente_id: 'ing-huevo', cantidad_base: 4, unidad: 'unidad', texto_principiante: null, es_opcional: false, es_principal: true, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-huevo')! },
      { receta_id: 'rec-tortilla', ingrediente_id: 'ing-cebolla', cantidad_base: 1, unidad: 'unidad', texto_principiante: null, es_opcional: false, es_principal: false, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-cebolla')! },
      { receta_id: 'rec-tortilla', ingrediente_id: 'ing-sal', cantidad_base: 1, unidad: 'pizca', texto_principiante: null, es_opcional: false, es_principal: false, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-sal')! },
    ],
  },
  {
    id: 'rec-omelette',
    titulo: 'Omelette de queso',
    descripcion_corta: 'Rápido, fácil y con el queso que tengas a mano.',
    categoria: 'salado',
    tiempo_minutos: 10,
    dificultad: 'cero_cocina',
    porciones_base: 1,
    pasos: [
      { orden: 1, texto: 'Batir los huevos con una pizca de sal.', tiempo_segundos: 30 },
      { orden: 2, texto: 'Calentar una sartén antiadherente con un poco de aceite.', tiempo_segundos: 60 },
      { orden: 3, texto: 'Verter los huevos y cocinar 1 minuto.', tiempo_segundos: 60 },
      { orden: 4, texto: 'Agregar el queso en el centro y doblar.', tiempo_segundos: 60 },
    ],
    tip_principiante: 'El queso cremoso funde mejor que el rallado. Si usás rallado, mezclalo con los huevos.',
    etiquetas_dieta: ['vegetariano', 'sin_tacc', 'sin_frutos_secos'],
    macros_generales: { calorias: 320, perfil: 'rico en proteinas', proteinas: 22, carbohidratos: 2, grasas: 25 },
    imagen_url: '/recetas/omelette.webp',
    ingredientes: [
      { receta_id: 'rec-omelette', ingrediente_id: 'ing-huevo', cantidad_base: 2, unidad: 'unidad', texto_principiante: null, es_opcional: false, es_principal: true, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-huevo')! },
      { receta_id: 'rec-omelette', ingrediente_id: 'ing-queso', cantidad_base: 30, unidad: 'g', texto_principiante: '2 cdas', es_opcional: false, es_principal: false, reemplazo_sugerido: 'queso cremoso', reemplazo_ingrediente_id: 'ing-queso-cremoso', ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-queso')! },
    ],
  },
  {
    id: 'rec-palta-tostada',
    titulo: 'Tostada de palta',
    descripcion_corta: 'Desayuno o cena ligera en 5 minutos.',
    categoria: 'salado',
    tiempo_minutos: 5,
    dificultad: 'cero_cocina',
    porciones_base: 1,
    pasos: [
      { orden: 1, texto: 'Tostar el pan.', tiempo_segundos: 120 },
      { orden: 2, texto: 'Aplastar la palta con tenedor, sal y jugo de limón.', tiempo_segundos: 60 },
      { orden: 3, texto: 'Untar la palta sobre el pan tostado.', tiempo_segundos: 30 },
    ],
    tip_principiante: 'Elegí paltas que cedan un poco al tacto: ni duras ni pasadas.',
    etiquetas_dieta: ['vegetariano', 'sin_tacc'],
    macros_generales: { calorias: 250, perfil: 'rico en grasas saludables', proteinas: 5, carbohidratos: 20, grasas: 18 },
    imagen_url: '/recetas/palta-tostada.webp',
    ingredientes: [
      { receta_id: 'rec-palta-tostada', ingrediente_id: 'ing-pan', cantidad_base: 1, unidad: 'unidad', texto_principiante: null, es_opcional: false, es_principal: true, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-pan')! },
      { receta_id: 'rec-palta-tostada', ingrediente_id: 'ing-palta', cantidad_base: 0.5, unidad: 'unidad', texto_principiante: 'media palta', es_opcional: false, es_principal: true, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-palta')! },
      { receta_id: 'rec-palta-tostada', ingrediente_id: 'ing-tomate', cantidad_base: 0.5, unidad: 'unidad', texto_principiante: 'rodajas finas', es_opcional: true, es_principal: false, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-tomate')! },
    ],
  },
  {
    id: 'rec-ensalada-atun',
    titulo: 'Ensalada de atún',
    descripcion_corta: 'Fresca, proteica y lista en minutos.',
    categoria: 'salado',
    tiempo_minutos: 10,
    dificultad: 'cero_cocina',
    porciones_base: 2,
    pasos: [
      { orden: 1, texto: 'Escurrir el atún y desmenuzar.', tiempo_segundos: 30 },
      { orden: 2, texto: 'Cortar tomate en cubos.', tiempo_segundos: 60 },
      { orden: 3, texto: 'Mezclar atún, tomate, huevo picado (opcional) y aliñar.', tiempo_segundos: 60 },
    ],
    tip_principiante: 'Si no tenés huevo duro, saltea ese paso: queda rico igual.',
    etiquetas_dieta: ['sin_tacc', 'sin_lactosa', 'sin_frutos_secos'],
    macros_generales: { calorias: 180, perfil: 'rico en proteinas', proteinas: 25, carbohidratos: 5, grasas: 7 },
    imagen_url: '/recetas/ensalada-atun.webp',
    ingredientes: [
      { receta_id: 'rec-ensalada-atun', ingrediente_id: 'ing-atun', cantidad_base: 1, unidad: 'unidad', texto_principiante: '1 lata chica', es_opcional: false, es_principal: true, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-atun')! },
      { receta_id: 'rec-ensalada-atun', ingrediente_id: 'ing-tomate', cantidad_base: 2, unidad: 'unidad', texto_principiante: null, es_opcional: false, es_principal: false, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-tomate')! },
      { receta_id: 'rec-ensalada-atun', ingrediente_id: 'ing-huevo', cantidad_base: 2, unidad: 'unidad', texto_principiante: 'duros', es_opcional: true, es_principal: false, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-huevo')! },
    ],
  },
  {
    id: 'rec-guiso',
    titulo: 'Guiso de pollo y arroz',
    descripcion_corta: 'Plato único reconfortante para compartir.',
    categoria: 'salado',
    tiempo_minutos: 35,
    dificultad: 'facil',
    porciones_base: 4,
    pasos: [
      { orden: 1, texto: 'Dorar el pollo cortado en cubos.', tiempo_segundos: 600 },
      { orden: 2, texto: 'Agregar verduras y cocinar 5 minutos.', tiempo_segundos: 300 },
      { orden: 3, texto: 'Incorporar arroz y agua, cocinar tapado 20 min.', tiempo_segundos: 1200 },
    ],
    tip_principiante: 'El arroz absorbe todo el sabor del pollo y las verduras. No hace falta caldo.',
    etiquetas_dieta: ['sin_tacc', 'sin_lactosa', 'sin_frutos_secos'],
    macros_generales: { calorias: 350, perfil: 'balanceado', proteinas: 28, carbohidratos: 40, grasas: 8 },
    imagen_url: '/recetas/guiso.webp',
    ingredientes: [
      { receta_id: 'rec-guiso', ingrediente_id: 'ing-arroz', cantidad_base: 200, unidad: 'g', texto_principiante: '1 taza', es_opcional: false, es_principal: true, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-arroz')! },
      { receta_id: 'rec-guiso', ingrediente_id: 'ing-pollo', cantidad_base: 300, unidad: 'g', texto_principiante: '2 muslos', es_opcional: false, es_principal: true, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-pollo')! },
      { receta_id: 'rec-guiso', ingrediente_id: 'ing-tomate', cantidad_base: 1, unidad: 'unidad', texto_principiante: null, es_opcional: false, es_principal: false, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-tomate')! },
      { receta_id: 'rec-guiso', ingrediente_id: 'ing-morron', cantidad_base: 1, unidad: 'unidad', texto_principiante: null, es_opcional: false, es_principal: false, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-morron')! },
      { receta_id: 'rec-guiso', ingrediente_id: 'ing-zanahoria', cantidad_base: 1, unidad: 'unidad', texto_principiante: null, es_opcional: false, es_principal: false, reemplazo_sugerido: null, reemplazo_ingrediente_id: null, ingrediente: MOCK_INGREDIENTES.find(i => i.id === 'ing-zanahoria')! },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Mock Functions (SIN cache)
// ─────────────────────────────────────────────────────────────────────────────

import type { Estado } from "./datos";

export async function obtenerCatalogoMock(): Promise<Estado<RecetaConIngredientes[]>> {
  return { ok: true, datos: MOCK_RECETAS };
}

export async function obtenerIngredientesMock(): Promise<Estado<Ingrediente[]>> {
  return { ok: true, datos: MOCK_INGREDIENTES };
}

export async function obtenerRecetaMock(id: string): Promise<Estado<RecetaConIngredientes | null>> {
  const receta = MOCK_RECETAS.find(r => r.id === id);
  return { ok: true, datos: receta ?? null };
}