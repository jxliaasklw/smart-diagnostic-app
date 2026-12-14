
// À compléter avec une IA générative, selon les étapes du sujet.
// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].

function distance(a, b) {
  // Calcul de la distance euclidienne entre deux vecteurs de 10 nombres.
  let somme = 0;

  for (let i = 0; i < 10; i++) {
    somme += (a[i] - b[i]) ** 2;
  }

  return Math.sqrt(somme);
}

function classify(samples, v, k, maxDistance) {
  // Vérifier qu'il y a suffisamment d'exemples.
  if (samples.length < k) {
    throw new Error("Nombre d'exemples insuffisant pour k voisins.");
  }

  // Calculer les distances sans modifier le tableau initial.
  const voisins = samples.map(sample => ({
    label: sample.label,
    d: distance(sample.v, v)
  }));

  // Trier les exemples par distance croissante.
  voisins.sort((a, b) => a.d - b.d);

  // Sélectionner les k exemples les plus proches.
  const proches = voisins.slice(0, k);

  // Compter les votes pour chaque classe (0, 1 et 2).
  const votes = [0, 0, 0];

  for (const voisin of proches) {
    votes[voisin.label]++;
  }

  // Distance du voisin le plus proche.
  const d = proches[0].d;

  // Chercher une classe ayant strictement plus de la moitié des votes.
  let label = -1;

  for (let i = 0; i < 3; i++) {
    if (votes[i] > k / 2) {
      label = i;
      break;
    }
  }

  // Rejet si la distance maximale est dépassée.
  if (d > maxDistance) {
    label = -1;
  }

  return { label, votes, d };
}
