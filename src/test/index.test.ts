// Tests unitaires écrits par l'enseignant. Ne modifiez pas ce fichier.

import { countPositiveNumbers } from '../index';

describe('countPositiveNumbers', () => {
    test('compte les nombres positifs dans un tableau mixte', () => {
        expect(countPositiveNumbers([1, -2, 3, 4, -5])).toBe(3);
    });

    test('retourne 0 pour un tableau de nombres négatifs', () => {
        expect(countPositiveNumbers([-1, -2, -3])).toBe(0);
    });

    test('compte les nombres positifs en ignorant les zéros', () => {
        expect(countPositiveNumbers([0, 2, 0, 3])).toBe(2);
    });

    test('retourne 0 pour un tableau vide', () => {
        expect(countPositiveNumbers([])).toBe(0);
    });

    test('compte tous les nombres dans un tableau entièrement positif', () => {
        expect(countPositiveNumbers([1, 2, 3, 4, 5])).toBe(5);
    });

    test('retourne 0 pour un tableau contenant uniquement des zéros', () => {
        expect(countPositiveNumbers([0, 0, 0])).toBe(0);
    });

    test('compte correctement avec des nombres décimaux positifs', () => {
        expect(countPositiveNumbers([1.5, -2.3, 0, 3.7, -4.1])).toBe(2);
    });

    test('compte un seul nombre positif dans un tableau', () => {
        expect(countPositiveNumbers([5])).toBe(1);
    });

    test('retourne 0 pour un seul nombre négatif', () => {
        expect(countPositiveNumbers([-5])).toBe(0);
    });

    test('retourne 0 pour un seul zéro', () => {
        expect(countPositiveNumbers([0])).toBe(0);
    });
});