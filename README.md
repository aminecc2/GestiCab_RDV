# GestiCab RDV

Prototype de site web pour la prise de rendez-vous médicaux avec sélection du médecin, du créneau horaire et du motif de consultation. L'interface prépare l'intégration d'une authentification Google et d'un appel REST vers l'API GestiCab.

## Structure du projet
- `frontend/` : application React + Vite (TypeScript) contenant l'interface de réservation.
- `README.md` : documentation générale et instructions de démarrage.

## Prérequis
- Node.js 18+
- npm

## Démarrer l'interface
```bash
cd frontend
npm install
npm run dev
```
L'application s'exécute par défaut sur http://localhost:5173.

## Build de production
```bash
cd frontend
npm run build
```
Le résultat est généré dans `frontend/dist`.

## Fonctionnalités couvertes
- Sélection du médecin parmi une liste fictive.
- Sélection de créneaux horaires prédéfinis.
- Choix du motif de consultation avec champ libre optionnel.
- Bouton d'authentification Google (simulation) pour préparer l'intégration OAuth.
- Préparation de l'appel REST (`createAppointment`) vers l'API GestiCab, avec point d'entrée configurable via `VITE_API_URL`.

## Personnalisation de l'API
Définissez `VITE_API_URL` dans un fichier `frontend/.env` pour pointer vers l'instance de l'API GestiCab. Le client (`src/api/client.ts`) est prêt à être relié à un `fetch` ou `axios` dès que l'API sera disponible.
