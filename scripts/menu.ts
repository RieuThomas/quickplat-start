// TD installation (jour 1) : point de départ.
// Lire data/plats.json, calculer le total de la commande en centimes, puis l'afficher en euros.
// Lancer : pnpm tsx scripts/menu.ts

import { readFile } from 'node:fs/promises'

type OrderLine = {
  name: string
  priceCents: number
  quantity: number
}

// Étape 1 : lire le fichier avec readFile (pensez à await) et JSON.parse.
// Étape 2 : typer le résultat en OrderLine[].
// Étape 3 : calculer le total en centimes (reduce).
// Étape 4 : afficher le total en euros avec Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).

export async function readFilefunction() {
  const result = await readFile('data/plats.json', 'utf-8')
  const plats: OrderLine[] = JSON.parse(result)
  
  const total: number = plats.reduce((acc, cur) => acc + (cur.quantity * cur.priceCents), 0)
  const totalEuro: string = Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(total/100)

  return console.log(totalEuro)
}

readFilefunction()
