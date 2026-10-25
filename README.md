# Notions avancées - TD1 - Compter les nombres positifs dans un tableau

## Consignes

Écrivez une fonction fléchée qui :

1. reçoit en argument un tableau de nombres
2. parcourt ce tableau du début à la fin
3. compte combien de valeurs sont strictement supérieures à 0
4. retourne ce nombre

**Signature de la fonction :**

```ts
function countPositiveNumbers(numbers: number[]): number;
```

## Exemples

```ts
countPositiveNumbers([1, -2, 3, 4, -5]); // 3
countPositiveNumbers([-1, -2, -3]); // 0
countPositiveNumbers([0, 2, 0, 3]); // 2
```
