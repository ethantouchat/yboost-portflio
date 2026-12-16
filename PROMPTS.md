# Journal des prompts

Les éléments du portfolio ont été créés et modifiés à partir des demandes ci-dessous et des informations fournies par Ethan. Aucun contenu externe n'a été utilisé.

## Demandes du défi

> Challenge progressif sur les 3 jours  
> Structure de base :  
> • Créer une page HTML personnelle avec sections (À propos, Compétences, Projets, Contact)  
> • Générer le CSS de base avec un thème moderne  
> • Utiliser uniquement des prompts pour la génération  
> Interactivité :  
> • Ajouter un formulaire de contact fonctionnel  
> • Créer un carrousel de projets avec JavaScript  
> • Implémenter un mode sombre/clair  
> • Animation d'entrée des éléments  
> Fonctionnalités avancées :  
> • Système de filtrage des projets par catégorie  
> • Validation du formulaire en temps réel  
> • Compteur de visites (localStorage)  
> • Responsive design optimisé  
> Personnalisation et optimisation :  
> • Amélioration du design selon les goûts personnels  
> • Optimisation des performances (compression images, minification)  
> • Tests sur différents navigateurs  
> • Documentation du processus de création  
> • Créer un CV gamifié  
> Contraintes du défi :  
> Obligation de documenter chaque prompt utilisé

## Prompts de création et de modification

1. « faire voir la page du site »
2. « et sa lance le moi »
3. « lance le moi sur google »
4. « prend les info sur cette photo et mes les /remplace par celle deja mise »
5. « prend ma photo a la place de mettre ce vieux doc en photo »
6. « je tai envoyer les regle de lexo dit moi si tout es ffait ou pas ? »
7. « Challenge progressif sur les 3 jours » — exigences complètes recopiées ci-dessus.
8. « fait ce qui nest toujour pas fait »

## Résultats réalisés à partir de ces prompts

- Création de la page HTML et de son thème CSS.
- Remplacement du contenu par les informations du CV fourni en image et extraction du portrait.
- Ajout du carrousel, des filtres, du formulaire avec validation, du compteur local, des animations et du CV interactif.
- Le formulaire prépare un courriel dans l'application de messagerie de l'utilisateur ; il ne transmet pas directement les messages à un serveur.

## Vérifications et limites

- Tests d'interaction dans le navigateur Chromium intégré : navigation du carrousel, filtres, erreurs de validation puis correction, bascule de thème, progression XP et affichage mobile à 375 px sans débordement horizontal.
- Test de rendu sans interface dans Microsoft Edge : page et sections principales chargées.
- Le portrait est recadré à 144 × 144 px et pèse environ 18 Ko.
- Les tests dans Firefox et Safari n'ont pas été exécutés ; le test Edge est un contrôle de chargement, pas une suite d'interactions complète.
- Le CSS source reste lisible dans `style.css` ; `style.min.css` est sa version de livraison. Après toute modification du CSS, régénérer le fichier avec `node minify-css.cjs`.
- L'envoi du formulaire dépend de l'application de messagerie configurée sur l'appareil. Un envoi direct nécessiterait un serveur ou un service de formulaire.

