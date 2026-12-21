# Application web de suivi des tâches 

https://maeldey.github.io/suiviTachesBerger/

## Objectif 
Cette application permet de mesurer le temps passé sur différentes tâches au cours d'une journée de berger. 
L'objectif est de recueillir des informations pour optimiser le temps de travail, en limitant les tâches ayant peu de valeur ajoutée. 

## Fonctionnement technique
La page est constituée d'un bloc de saisie et d'un bloc historique du jour.
Le bloc de saisie permet à l'utilisateur d'entrer la tâche qu'il réalise parmi une liste de tâches prédéfinies, puis de compter son temps de travail ou de l'entrer. Il a la possibilité d'écrire des notes. Le bouton "Enregistrer dans Google Sheets"

## Organisation du code
`index.html` contient la structure de la page, `styles.css` sa présentation et le dossier `js/` les modules JavaScript natifs : composants d'interface, utilitaires et service Google Sheets. La page doit être servie via HTTP(S) (par exemple avec un hébergement statique ou un serveur local), car les navigateurs n'autorisent généralement pas les imports ES modules depuis une ouverture directe en `file://`.

Les tâches prédéfinies se gèrent depuis le panneau latéral. La liste personnalisée est conservée dans le stockage local du navigateur (`localStorage`) et n'est pas partagée entre appareils ou navigateurs.
