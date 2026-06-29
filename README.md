# Docker Deployment — Web Agency

> Projet académique d'administration système : mise en place d'une infrastructure Docker pour standardiser les environnements de développement et de déploiement d'une agence web.

---

## Contexte du projet

Une agence de développement web faisait face à des erreurs récurrentes lors du passage en production de ses applications. Les développeurs travaillant sur des systèmes variés (Windows, macOS, Linux) rencontraient systématiquement le problème du **"ça fonctionne sur ma machine"**.

L'objectif de ce projet est de mettre en place **Docker** comme solution de conteneurisation pour garantir un environnement d'exécution strictement identique du poste de développement jusqu'au serveur de production.

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Poste développeur                    │
│              Docker local (tout OS)                     │
└──────────────────────┬──────────────────────────────────┘
                       │
          ┌────────────┴────────────┐
          │                         │
┌─────────▼──────────┐   ┌──────────▼─────────┐
│  VM 1 — Préproduction│   │  VM 2 — Production  │
│  docker-preproduction│   │  docker-production  │
│  192.168.129.84/23  │   │  192.168.129.82/23  │
│  Ubuntu Server LTS  │   │  Ubuntu Server LTS  │
└─────────────────────┘   └─────────────────────┘
```

| Élément              | Valeur                   | Rôle                                         |
|----------------------|--------------------------|----------------------------------------------|
| VM 1                 | `docker-preproduction`   | Serveur de test et de préproduction          |
| VM 2                 | `docker-production`      | Serveur de production                        |
| OS serveurs          | Ubuntu Server 24.04.4 LTS| Stabilité et compatibilité Docker            |
| Technologie          | Docker Engine            | Exécution des conteneurs                     |
| Outil complémentaire | Docker Compose           | Définition et lancement reproductible        |
| Application pilote   | Node.js (HTTP)           | Démonstration du fonctionnement              |
| Port hôte            | `8080`                   | Port exposé sur la machine hôte             |
| Port conteneur       | `3000`                   | Port interne de l'application                |

---

## Structure du projet

```
docker-deployment-web-agency/
├── phase-1-analyse/
│   └── rapport-analyse.pdf          # Analyse des besoins, choix techniques, planning
├── phase-2-implementation/
│   ├── rapport-implementation.pdf   # Documentation technique complète de l'implémentation
│   └── mon-app/
│       ├── app.js                   # Application web Node.js (serveur HTTP)
│       ├── Dockerfile               # Image Docker basée sur node:18-alpine
│       ├── docker-compose.yml       # Orchestration : réseau, volumes, ports
│       └── package.json             # Métadonnées Node.js
└── README.md
```

---

## Stack technique

- **Runtime** : Node.js 18 (image Alpine)
- **Conteneurisation** : Docker Engine
- **Orchestration** : Docker Compose v3.8
- **OS serveurs** : Ubuntu Server 24.04.4 LTS
- **Réseau Docker** : Bridge (`reseau-app`)
- **Persistance** : Volume nommé (`app-logs`)

---

## Démarrage rapide

### Prérequis

- [Docker](https://docs.docker.com/get-docker/) installé
- [Docker Compose](https://docs.docker.com/compose/install/) installé

### Lancer l'application avec Docker Compose (recommandé)

```bash
cd docker-deployment-web-agency/phase-2-implementation/mon-app

# Construire et lancer
docker compose up -d

# Vérifier que le conteneur tourne
docker compose ps

# Tester l'application
curl http://localhost:8080
```

### Lancer manuellement avec Docker

```bash
cd phase-2-implementation/mon-app

# Construire l'image
docker build -t mon-app:1.0 .

# Lancer le conteneur
docker run -d -p 8080:3000 --name conteneur-app mon-app:1.0

# Tester
curl http://localhost:8080
```

---

## Commandes utiles

```bash
# Voir l'état du service
docker compose ps

# Voir les logs en temps réel
docker compose logs -f

# Arrêter le service
docker compose down

# Redémarrer le service
docker compose restart

# Reconstruire après modification du code
docker compose up -d --build

# Accéder à l'intérieur du conteneur
docker exec -it conteneur-app sh

# Lister les images Docker
docker images

# Nettoyer les ressources inutilisées
docker system prune -f
```

---

## Phases du projet

| Phase | Description                          | Livrable                        |
|-------|--------------------------------------|---------------------------------|
| 1     | Analyse des besoins et choix techniques | `rapport-analyse.pdf`        |
| 2     | Préparation des VMs et installation Docker | —                         |
| 3     | Conteneurisation de l'application pilote | `mon-app/` + `rapport-implementation.pdf` |
| 4     | Tests en local et en préproduction   | —                               |
| 5     | Déploiement progressif en production | —                               |
| 6     | Documentation et accompagnement      | Ce dépôt                        |

---

## Auteurs

Projet réalisé dans le cadre du cours **Administration Système** :

- **Safouane Abbit** (567603)
- **Bilal El Yahyaoui** (539616)
- **Malcom Ogouby-Komlan-Diogo** (571395)
- **Ilyass Ouali Alami** (561225)