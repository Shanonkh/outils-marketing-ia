# Review miner

**Ce que tes clients disent vraiment, en une minute.**

[Tester l'outil](LIEN_DE_LA_PAGE)

[![Aperçu du Review miner](poster.jpg)](demo.mp4)

[Voir la démo vidéo](demo.mp4) : de l'import des avis Trustpilot de Back Market au rapport complet.

## Le problème

Pendant mon alternance dans un groupe hôtelier, j'ai dû analyser plus de 1 000 avis clients de plusieurs hôtels et restaurants. Le plus long n'était pas l'analyse : c'était le tri.

La plupart des marques regardent leur note moyenne et passent à côté de l'essentiel : ce que les clients aiment, ce qui les fait fuir et les mots qu'ils emploient pour en parler.

## Ce que fait l'outil

1. On choisit la marque et son secteur puis on ajoute des avis :
   - **en import automatique** depuis Google Maps ou Trustpilot, jusqu'à plusieurs milliers d'avis (via Apify) ;
   - **depuis un Google Sheet**, par exemple rempli par un scénario Make ;
   - **en collant le texte** d'une page d'avis ou de commentaires : l'IA en extrait les avis ;
   - **depuis un fichier CSV**.
2. La page calcule elle-même les chiffres clés : solde d'avis, note moyenne, taux de satisfaction, répartition par étoiles.
3. L'IA regroupe les avis en thèmes, chacun avec un nombre d'avis et une citation.
4. Le rapport se lit en quatre onglets :
   - **Thèmes** : ce qui plaît, ce qui coince, avec un niveau de gravité
   - **Plan d'action** : le problème à corriger en priorité et 3 étapes concrètes
   - **Messages** : les mots des clients et 5 idées de messages marketing
   - **Réponses aux avis** : une réponse adaptée à chaque type d'avis (fâché, mitigé, positif)

## Mes choix

- **Les chiffres sont calculés par le code, pas par l'IA.** La moyenne et la répartition restent exactes. L'IA ne fait que lire et regrouper.
- **Chaque thème est appuyé par une citation réelle** pour vérifier que rien n'est inventé.
- **Chaque idée de message renvoie à un thème** pour qu'une recommandation parte toujours de ce que disent les clients.
- **Les avis négatifs reçoivent une réponse**, parce qu'un avis laissé sans réponse se voit autant qu'un mauvais avis.
- **On colle le texte, on ne scrape pas** : les plateformes encadrent la collecte automatique. L'utilisateur copie la page lui-même, l'IA fait le tri.

## Installation

La page s'utilise depuis claude.ai. Chaque personne utilise ses propres comptes : aucune clé ni aucun crédit n'est partagé.

### 1. Ce qui marche sans rien installer
Les pages, la FAQ et les chiffres (solde d'avis, note moyenne, répartition) s'affichent pour tout le monde.

### 2. L'analyse par l'IA, le copier-coller et le CSV
Il suffit d'ouvrir la page en étant connecté à un compte Claude.

### 3. L'import automatique Google Maps et Trustpilot
1. Crée un compte gratuit sur [apify.com](https://apify.com). Le crédit mensuel offert couvre plusieurs milliers d'avis (environ 0,60 $ pour 1 000 avis).
2. Dans Claude, ouvre **Paramètres > Connecteurs** et ajoute un **connecteur personnalisé**.
3. Nomme-le exactement **Apify Avis** : la page le cherche sous ce nom.
4. Colle cette adresse :
   ```
   https://mcp.apify.com/?tools=compass/Google-Maps-Reviews-Scraper,automation-lab/trustpilot,get-actor-run,get-dataset-items
   ```
5. Valide puis connecte-toi à ton compte Apify.
6. Recharge la page : l'onglet « Import automatique » fonctionne.

### 4. L'import Google Sheet
Active le connecteur **Google Sheets** dans les connecteurs de Claude.

### Liens Google Maps
Colle le lien complet de la fiche (il commence par `https://www.google.com/maps/place/`), pas le lien court du bouton « Partager ».

## Le solde d'avis

Part d'avis à 4 ou 5 étoiles, moins part d'avis à 1 ou 2 étoiles. Il va de -100 à +100 et se lit plus vite qu'une moyenne : une note de 3,7/5 peut cacher un quart de clients mécontents.

## Limites

- Le nombre d'avis par thème est une estimation de l'IA, à vérifier sur un échantillon.
- 5 000 avis maximum par analyse. Au-delà de 250, l'analyse se fait par paquets puis une synthèse.
- L'analyse par l'IA et l'import automatique fonctionnent depuis la page en ligne. Ouverte ailleurs, la page affiche les chiffres mais pas l'analyse.

## Exemple

Le bouton « Essayer avec Back Market » récupère en direct 200 avis Trustpilot publics de la marque (connecteur Apify nécessaire).

