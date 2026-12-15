# Social pulse

**Le tableau de bord social media qui dit quoi publier la semaine prochaine.**

[Tester l'outil](LIEN_DE_LA_PAGE)

## Le problème

Les chiffres des réseaux sociaux sont éparpillés entre Instagram, TikTok, YouTube et LinkedIn. Chaque plateforme a ses statistiques mais aucune ne dit pourquoi un post a marché ni quoi tourner ensuite. Résultat : on regarde les vues, on passe au post suivant et les idées restent dans les notes du téléphone.

## Ce que fait l'outil

1. **Vue d'ensemble** : la portée par plateforme sur 7, 30 ou 90 jours comparée à la période d'avant, l'évolution sur 12 semaines, le meilleur jour pour publier, la régularité par rapport à un objectif de posts par semaine et les meilleurs posts de la période.
2. **Plateformes** : le détail de chaque réseau et une analyse de ce qui marche, de ce qui ne marche pas et de ce qu'il faut tester ensuite.
3. **Posts** : chaque post comparé à la moyenne de sa plateforme avec un indice (100 = post moyen du compte). Un clic ouvre l'audit du post et une lecture de creative strategist : type de contenu, mécanique de l'accroche, angle, émotion, verdict, à refaire, à éviter et prochaine idée.
4. **Tendances** : les posts qui décollent sur les hashtags de la niche, les créateurs à suivre et une lecture des sujets, formats et accroches qui reviennent.
5. **Planificateur** : un tableau en colonnes de l'idée à la publication (Idée, Recherche, Écriture, À tourner, Tourné, Montage, Publié), une page de recherche par idée, l'écriture du script en trois temps avec l'aide de l'IA et un calendrier de tournage et de publication.
6. **Quoi publier cette semaine** : trois idées tirées des posts qui ont le mieux marché, à ajouter au planificateur en un clic.

## Mes choix

- **Comparer un post à son compte, pas au voisin.** L'indice compare chaque post à la moyenne de sa plateforme sur le même compte. Un post à 5 000 vues peut être un succès sur un petit compte.
- **Des chiffres qui servent à décider.** Chaque lecture de l'IA s'appuie sur des posts précis, cités par leur légende, et finit par une action : un test à lancer, une idée à tourner.
- **Penser comme une creative strategist.** Un post qui marche est relu comme une pub : type d'annonce, mécanique d'accroche, angle et émotion. Le bouton « Copier pour Ad lab » envoie ce post vers [Ad lab](../ad-lab/) pour le décliner en briefs de pubs.
- **De l'analyse à l'action sans changer d'outil.** Une lecture ou une tendance devient une idée dans le planificateur puis un script puis une date de tournage.
- **Plusieurs comptes.** Chaque compte a ses identifiants, ses hashtags, son objectif et ses idées.
- **Les données restent dans le navigateur.** Rien n'est envoyé ailleurs que pour récupérer les chiffres publics. Une sauvegarde se copie et s'importe en un clic.

## Installation

1. Ouvrir la page en étant connecté à un compte Claude. Un compte d'exemple montre l'outil avec des chiffres inventés.
2. Pour récupérer les vrais chiffres : ajouter sur claude.ai (Paramètres > Connecteurs) un connecteur personnalisé nommé **Apify Social** avec cette adresse :

```
https://mcp.apify.com/?tools=apify/instagram-profile-scraper,apify/instagram-hashtag-scraper,clockworks/tiktok-scraper,streamers/youtube-channel-scraper,harvestapi/linkedin-profile-posts,harvestapi/linkedin-company-posts,get-actor-run,get-dataset-items
```

3. Dans Réglages : ajouter son compte, ses identifiants et ses hashtags puis cliquer sur « Actualiser les chiffres ».

## Limites

- Seuls les chiffres publics sont lus : pas la portée réelle, pas le temps de visionnage, pas les statistiques d'audience.
- Le nombre d'abonnés LinkedIn se tape à la main.
- Chaque actualisation utilise des crédits Apify (quelques centimes par compte).
- Les scrapers dépendent des plateformes : un changement chez Instagram ou TikTok peut casser une récupération le temps qu'Apify la corrige.
