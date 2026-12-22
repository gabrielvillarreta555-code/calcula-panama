/**
 * Índice académico universitario con la escala de la Universidad Tecnológica de Panamá (BLS-CP-EST-001).
 * Estatuto Universitario de la UTP, publicado en su Libreta Estudiantil (I semestre de 2022):
 * - Art. 209: A equivale a 3, B a 2, C a 1, D y F a 0.
 * - Art. 210: puntos de calificación = valor de la letra × créditos de la asignatura; índice = puntos ÷ créditos cursados.
 * - Art. 211: de 1.00 a 1.74 equivale a C, de 1.75 a 2.49 a B y de 2.50 a 3.00 a A.
 * - Art. 212: con índice de carrera menor de 1.00, el estudiante solo puede matricularse como condicional.
 * Motor puro, sin DOM.
 */
import { bounded } from './calculations';

export const UTP_POINTS = { A: 3, B: 2, C: 1, D: 0, F: 0 } as const;
export type Letter = keyof typeof UTP_POINTS;
export interface Course { letter: Letter; credits: number }

export function letterOfIndex(index: number): 'A' | 'B' | 'C' | null {
  const r = Math.round(index * 100) / 100;
  if (r >= 2.5) return 'A';
  if (r >= 1.75) return 'B';
  if (r >= 1) return 'C';
  return null;
}

export function academicIndex(courses: Course[], previous?: { index: number; credits: number }) {
  if (!courses.length || courses.length > 20) throw new Error('Introduce entre 1 y 20 asignaturas.');
  let points = 0, credits = 0;
  for (const c of courses) {
    if (!(c.letter in UTP_POINTS)) throw new Error('Calificación: elige A, B, C, D o F.');
    bounded(c.credits, 'Créditos', 0.5, 20);
    points += UTP_POINTS[c.letter] * c.credits; credits += c.credits;
  }
  const term = points / credits;
  let total = term, totalPoints = points, totalCredits = credits;
  if (previous && previous.credits > 0) {
    bounded(previous.index, 'Índice anterior', 0, 3); bounded(previous.credits, 'Créditos anteriores', 0, 1000);
    totalPoints = points + previous.index * previous.credits; totalCredits = credits + previous.credits;
    total = totalPoints / totalCredits;
  }
  return { points, credits, term, total, totalPoints, totalCredits, letter: letterOfIndex(total), conditional: Math.round(total * 100) / 100 < 1 };
}
