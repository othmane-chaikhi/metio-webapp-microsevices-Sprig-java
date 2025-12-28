# 🌤️ Rapport de Stage
## Développement d'une Plateforme Météo Distribuée basée sur une Architecture Microservices

---

## Résumé

Ce rapport présente le travail réalisé dans le cadre d'un projet académique portant sur la conception et le développement d'une plateforme météo distribuée basée sur une architecture microservices.
L'objectif principal de ce projet est de créer une application moderne permettant :
- de centraliser la gestion des villes et leurs données météorologiques,
- de suivre les conditions météo en temps réel,
- de générer des alertes automatiques selon les conditions météorologiques,
- de conserver un historique des données météo pour chaque ville,
- de fournir des prévisions météo sur 8 jours.
La méthodologie adoptée s'est appuyée sur une démarche progressive : analyse des besoins, conception de l'architecture microservices, puis développement de la solution avec Java 17, Spring Boot, Spring Cloud, Eureka, API Gateway et SQLite.
La première phase du projet a permis de mettre en place les fonctionnalités essentielles :
- gestion des villes (ajout, suppression, consultation),
- récupération des données météo en temps réel via API externe (OpenWeatherMap),
- génération automatique d'alertes météo (chaleur, froid, pluie),
- collecte et stockage de l'historique météo toutes les 30 secondes,
- prévisions météo sur 8 jours,
- interface web moderne avec dashboard interactif.
Au-delà de cette première version, le projet ouvre la voie à des évolutions futures telles que l'ajout de notifications en temps réel, l'intégration de cartes géographiques, l'exportation de rapports statistiques, et l'extension à d'autres pays.
Ce travail illustre la valeur ajoutée de l'architecture microservices dans le développement d'applications distribuées, en apportant plus de modularité, de scalabilité et de maintenabilité aux systèmes modernes.

---

## Abstract

This report presents the work carried out in the context of an academic project focusing on the design and development of a distributed weather platform based on a microservices architecture.

The main objective of this project is to create a modern application that enables:

- centralized management of cities and their weather data,
- real-time weather condition tracking,
- automatic alert generation based on weather conditions,
- weather history storage for each city,
- 8-day weather forecasts.

The adopted methodology followed a step-by-step approach: needs analysis, microservices architecture design, and development of the solution with Java 17, Spring Boot, Spring Cloud, Eureka, API Gateway, and SQLite.

The first phase of the project implemented the essential features:

- city management (add, delete, view),
- real-time weather data retrieval via external API (OpenWeatherMap),
- automatic weather alert generation (heat, cold, rain),
- weather history collection and storage every 30 seconds,
- 8-day weather forecasts,
- modern web interface with interactive dashboard.

Beyond this initial version, the project paves the way for future enhancements such as real-time notifications, geographic map integration, statistical report export, and extension to other countries.

This work highlights the added value of microservices architecture in developing distributed applications, providing greater modularity, scalability, and maintainability to modern systems.

---

## Liste des Abréviations

- **UML** : Unified Modeling Language
- **SQL** : Structured Query Language
- **CRUD** : Create, Read, Update, Delete
- **API** : Application Programming Interface
- **REST** : Representational State Transfer
- **IDE** : Integrated Development Environment
- **MVC** : Model-View-Controller
- **JPA** : Java Persistence API
- **ORM** : Object-Relational Mapping
- **JDBC** : Java Database Connectivity
- **HTML** : HyperText Markup Language
- **CSS** : Cascading Style Sheets
- **JS** : JavaScript
- **UI** : User Interface
- **UX** : User Experience
- **SaaS** : Software as a Service
- **HTTP** : HyperText Transfer Protocol
- **JSON** : JavaScript Object Notation
- **SGBD** : Système de Gestion de Base de Données
- **DDL** : Data Definition Language
- **DML** : Data Manipulation Language

---

## Remerciements

Je tiens tout d'abord à exprimer ma profonde gratitude à mon établissement académique qui m'a permis de réaliser ce projet dans le cadre de mon parcours de formation.

Je remercie chaleureusement mon encadrant pédagogique pour sa disponibilité, ses conseils, son accompagnement et la confiance qu'il m'a accordée tout au long de ce projet.

Je tiens également à remercier l'ensemble de mes professeurs qui m'ont fourni les connaissances et les compétences nécessaires pour mener à bien ce projet. Leur encadrement académique a été d'une grande aide tout au long de mon parcours.

Enfin, j'adresse mes sincères remerciements à la communauté open-source et aux développeurs des technologies utilisées (Spring, Eureka, SQLite) pour leurs outils et documentations qui ont facilité le développement de ce projet.

---

## Table des Matières

1. Introduction
2. Présentation du Projet
3. Architecture et Technologies
4. Méthodologie de Développement
5. Fonctionnalités Développées
6. Résultats Obtenus et Difficultés Rencontrées
7. Conception UML
8. Captures d'Écran
9. Perspectives d'Évolution
10. Conclusion Générale
11. Extraits de Code
12. Bibliographie

---

## 1. Introduction

Dans un contexte marqué par la digitalisation croissante des services et l'évolution constante des besoins en données météorologiques, la création d'applications distribuées et scalables devient un enjeu essentiel. Les organisations modernes doivent assurer la disponibilité, la performance et la maintenabilité de leurs systèmes afin de garantir un service rapide et de qualité aux utilisateurs.

C'est dans ce cadre que s'inscrit ce projet de développement d'une plateforme météo distribuée basée sur une architecture microservices. Cette plateforme vise à améliorer l'accès aux informations météorologiques, à assurer un suivi détaillé des conditions météo et à fournir des outils de prévision pour les utilisateurs.

L'objectif principal de ce projet a été la conception et le développement d'une application web moderne utilisant l'architecture microservices. Cette application vise à améliorer le processus de gestion des données météorologiques, à assurer un suivi en temps réel des conditions météo et à fournir des outils de prévision et d'alerte pour les utilisateurs.

Le présent rapport est structuré comme suit :

- La première partie présente le contexte et l'environnement du projet, en mettant en avant les besoins identifiés et les objectifs visés.
- La deuxième partie décrit en détail l'architecture technique, les technologies utilisées et le développement des différents microservices.
- La troisième partie présente les fonctionnalités développées, les résultats obtenus et les difficultés rencontrées.
- Enfin, la quatrième partie propose une évaluation et une conclusion, mettant en lumière les acquis de ce projet ainsi que les perspectives d'amélioration.

---

## 2. Présentation du Projet

### 2.1. Contexte et Objectifs

Le projet consiste en le développement d'une plateforme météo distribuée permettant de gérer et de suivre les données météorologiques pour plusieurs villes. Cette plateforme s'appuie sur une architecture microservices moderne, offrant ainsi modularité, scalabilité et maintenabilité.

**Objectifs principaux :**

- Centraliser la gestion des villes et leurs informations météorologiques
- Fournir des données météo en temps réel via une API externe (OpenWeatherMap)
- Générer automatiquement des alertes selon les conditions météorologiques
- Conserver un historique des données météo pour chaque ville
- Proposer des prévisions météo sur 8 jours
- Offrir une interface web moderne et intuitive

### 2.2. Architecture Microservices

L'application est composée de six microservices indépendants :

1. **Eureka Server** : Service de découverte et d'enregistrement des microservices
2. **API Gateway** : Point d'entrée unique pour toutes les requêtes client
3. **City Service** : Gestion des villes (CRUD)
4. **Weather Service** : Récupération des données météo via API externe
5. **Alert Service** : Génération automatique d'alertes météo
6. **History Service** : Collecte et stockage de l'historique météo

### 2.3. Avantages de l'Architecture Microservices

- **Modularité** : Chaque service est indépendant et peut être développé, déployé et mis à jour séparément
- **Scalabilité** : Possibilité de scaler chaque service selon ses besoins spécifiques
- **Résilience** : La défaillance d'un service n'affecte pas les autres
- **Technologies hétérogènes** : Chaque service peut utiliser la technologie la plus adaptée
- **Maintenabilité** : Code plus simple et plus facile à maintenir

---

## 3. Architecture et Technologies

### 3.1. Stack Technologique

**Backend :**
- **Java 17** : Langage de programmation principal
- **Spring Boot 3.2.11** : Framework de développement
- **Spring Cloud 2023.0.0** : Outils pour microservices
- **Spring Cloud Gateway** : API Gateway réactif
- **Netflix Eureka** : Service de découverte
- **Spring Data JPA** : Accès aux données
- **Hibernate** : ORM
- **SQLite** : Base de données embarquée
- **Feign Client** : Communication inter-services
- **Resilience4J** : Gestion de la résilience (Circuit Breaker, Retry)

**Frontend :**
- **HTML5** : Structure
- **Tailwind CSS** : Framework CSS utilitaire
- **JavaScript (Vanilla)** : Logique côté client
- **Font Awesome** : Icônes

**Outils de Développement :**
- **Maven** : Gestion des dépendances
- **IntelliJ IDEA** : IDE de développement

### 3.2. Architecture Détaillée

```
┌─────────────────┐
│   Frontend      │
│  (Dashboard)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  API Gateway    │
│   (Port 8080)   │
└────────┬────────┘
         │
    ┌────┴────┬──────────┬──────────┬──────────┐
    │         │          │          │          │
    ▼         ▼          ▼          ▼          ▼
┌──────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐
│Eureka│ │ City   │ │Weather │ │ Alert  │ │History │
│Server│ │Service │ │Service │ │Service │ │Service │
│ 8761 │ │ 8082   │ │ 8081   │ │ 8083   │ │ 8084   │
└──────┘ └────────┘ └────────┘ └────────┘ └────────┘
           │          │          │          │
           └──────────┴──────────┴──────────┘
                      │
                      ▼
              ┌──────────────┐
              │   SQLite     │
              │  Databases   │
              └──────────────┘
```

### 3.3. Communication Inter-Services

- **Service Discovery** : Eureka permet aux services de se découvrir automatiquement
- **Load Balancing** : Répartition automatique de la charge
- **API Gateway** : Point d'entrée unique avec routage intelligent
- **Feign Client** : Communication synchrone entre services
- **Resilience4J** : Gestion des pannes et retry automatique

---

## 4. Méthodologie de Développement

### 4.1. Phases du Projet

**Phase 1 : Analyse et Conception**
- Analyse des besoins fonctionnels
- Conception de l'architecture microservices
- Définition des interfaces entre services
- Modélisation des données

**Phase 2 : Développement des Services Backend**
- Configuration d'Eureka Server
- Développement de l'API Gateway
- Implémentation des microservices (City, Weather, Alert, History)
- Configuration des bases de données SQLite
- Mise en place de la communication inter-services

**Phase 3 : Développement Frontend**
- Création de l'interface utilisateur
- Intégration avec les APIs backend
- Implémentation des fonctionnalités interactives
- Amélioration de l'expérience utilisateur

**Phase 4 : Tests et Optimisation**
- Tests fonctionnels de chaque service
- Tests d'intégration entre services
- Optimisation des performances
- Correction des bugs

### 4.2. Bonnes Pratiques Appliquées

- **Séparation des responsabilités** : Chaque service a une responsabilité unique
- **API RESTful** : Interfaces standardisées et documentées
- **Gestion d'erreurs** : Fallback et circuit breaker pour la résilience
- **Logging** : Traçabilité des opérations
- **Configuration externalisée** : Fichiers YAML pour chaque service

---

## 5. Fonctionnalités Développées

### 5.1. Gestion des Villes

**Fonctionnalités :**
- Ajout de nouvelles villes (nom, pays)
- Consultation de la liste des villes
- Suppression de villes
- Interface utilisateur intuitive avec tableau interactif

**Service :** City Service (Port 8082)
**Base de données :** SQLite (`city-service/data/citydb.db`)

### 5.2. Données Météo en Temps Réel

**Fonctionnalités :**
- Récupération des données météo via OpenWeatherMap API
- Affichage de la température, humidité et conditions météo
- Fallback automatique vers données mockées si l'API est indisponible
- Circuit Breaker et Retry pour la résilience

**Service :** Weather Service (Port 8081)
**Intégration :** OpenWeatherMap API

### 5.3. Prévisions Météo 8 Jours

**Fonctionnalités :**
- Prévisions météo détaillées sur 8 jours
- Affichage des températures min/max par jour
- Conditions météo prévues
- Interface dédiée avec navigation séparée

**Service :** Weather Service (endpoint `/weather/{city}/forecast`)

### 5.4. Alertes Météo Automatiques

**Fonctionnalités :**
- Génération automatique d'alertes selon les conditions :
  - **Chaleur** : température > 35°C
  - **Froid** : température < 5°C
  - **Pluie** : conditions pluvieuses détectées
- Affichage des alertes actives par ville
- Interface dédiée pour la consultation

**Service :** Alert Service (Port 8083)

### 5.5. Historique Météo

**Fonctionnalités :**
- Collecte automatique des données météo toutes les 30 secondes
- Stockage de l'historique pour chaque ville
- Consultation de l'historique récent (10 dernières entrées)
- Affichage chronologique avec dates et heures

**Service :** History Service (Port 8084)
**Base de données :** SQLite (`history-service/data/historydb.db`)
**Collecte automatique :** Scheduled task toutes les 30 secondes

### 5.6. Dashboard Web

**Fonctionnalités :**
- Interface moderne avec Tailwind CSS
- Navigation intuitive entre les sections
- Actualisation automatique toutes les 30 secondes
- Design responsive (mobile, tablette, desktop)
- Icônes Font Awesome pour une meilleure UX

**Sections du Dashboard :**
- **Villes** : Gestion des villes
- **Météo** : Données météo en temps réel
- **Prévisions** : Prévisions 8 jours
- **Alertes** : Alertes météo actives
- **Historique** : Historique des données météo

---

## 6. Résultats Obtenus et Difficultés Rencontrées

### 6.1. Résultats Obtenus

**Architecture Microservices Fonctionnelle :**
- ✅ 6 microservices développés et opérationnels
- ✅ Service de découverte Eureka configuré
- ✅ API Gateway fonctionnel avec routage automatique
- ✅ Communication inter-services établie

**Fonctionnalités Implémentées :**
- ✅ Gestion complète des villes (CRUD)
- ✅ Récupération des données météo en temps réel
- ✅ Prévisions météo sur 8 jours
- ✅ Génération automatique d'alertes
- ✅ Historique météo avec collecte automatique
- ✅ Interface web moderne et responsive

**Base de Données :**
- ✅ Migration de H2 (in-memory) vers SQLite (persistant)
- ✅ Données persistantes entre les redémarrages
- ✅ Configuration automatique des répertoires

**Résilience et Performance :**
- ✅ Circuit Breaker implémenté pour Weather Service
- ✅ Retry automatique en cas d'échec
- ✅ Fallback vers données mockées
- ✅ Gestion des erreurs robuste

### 6.2. Difficultés Rencontrées

**1. Configuration de l'Architecture Microservices**
- **Problème** : Configuration complexe de Spring Cloud Gateway avec Eureka
- **Solution** : Documentation approfondie et configuration progressive des routes

**2. Communication Inter-Services**
- **Problème** : Découverte des services via Eureka
- **Solution** : Configuration correcte des noms de services et des ports

**3. Gestion de l'Historique dans le Frontend**
- **Problème** : Affichage de l'historique ne fonctionnait pas (problème de casse des noms de villes)
- **Solution** : Implémentation de matching insensible à la casse et réorganisation des données par champ `city`

**4. Migration vers SQLite**
- **Problème** : Création automatique des répertoires de base de données
- **Solution** : Création de classes `DatabaseConfig` avec `@PostConstruct` pour créer les répertoires au démarrage

**5. Format des Dates**
- **Problème** : Sérialisation des dates `LocalDateTime` depuis Java vers JSON
- **Solution** : Ajout de `@JsonFormat` sur les entités et amélioration du parsing côté frontend

**6. Prévisions Météo**
- **Problème** : Traitement des données de l'API OpenWeatherMap Forecast
- **Solution** : Groupement des prévisions par jour et calcul des min/max températures

---

## 7. Conception UML

### 7.1. Diagramme de Cas d'Utilisation

**Acteurs identifiés :**
- **Utilisateur** : Consulte les données météo, les prévisions, les alertes et l'historique, gère les villes

**Cas d'utilisation principaux :**
- Consulter les villes
- Ajouter une ville
- Supprimer une ville
- Consulter les données météo en temps réel
- Consulter les prévisions 8 jours
- Consulter les alertes actives
- Consulter l'historique par ville
- Actualiser les données
- Naviguer entre les sections

**Relations :**
- Les cas d'actualisation étendent les cas de consultation
- L'actualisation globale inclut toutes les consultations

**Code PlantUML :** Voir fichier `diagramme_use_case.puml`

### 7.2. Diagramme de Classes

**Entités principales :**

**City (City Service)**
- Attributs : id, name, country
- Relations : aucune (entité indépendante)
- Repository : CityRepository

**WeatherData (Weather Service)**
- Attributs : city, temperature, humidity, condition
- Utilisé pour les données météo en temps réel
- Service : WeatherService avec Circuit Breaker

**ForecastData (Weather Service)**
- Attributs : date, minTemperature, maxTemperature, humidity, condition, description
- Utilisé pour les prévisions 8 jours
- Service : WeatherService.getForecast()

**WeatherHistory (History Service)**
- Attributs : id, city, temperature, humidity, condition, recordedAt
- Relations : stocké dans History Service
- Repository : WeatherHistoryRepository
- Collecte automatique toutes les 30 secondes

**Alert (Alert Service)**
- Attributs : type, message, city
- Généré automatiquement par Alert Service
- Service : AlertService avec analyse des conditions

**Code PlantUML :** Voir fichier `diagramme_classes.puml`

### 7.3. Diagramme de Séquence

Le diagramme de séquence illustre les interactions entre les composants lors de la consultation des données météo, des alertes et de l'historique.

**Scénarios modélisés :**
- Consultation des données météo (avec fallback)
- Consultation des alertes (génération automatique)
- Consultation de l'historique (depuis SQLite)
- Collecte automatique de l'historique (scheduled task)

**Code PlantUML :** Voir fichier `diagramme_sequence.puml`

### 7.4. Diagramme de Déploiement

Le diagramme de déploiement montre l'architecture physique de la plateforme avec tous les composants et leurs interactions.

**Composants :**
- Eureka Server (port 8761) : Service de découverte
- API Gateway (port 8080) : Point d'entrée unique
- 4 Microservices (ports 8081-8084) : Services métier
- Bases de données SQLite : Persistance des données
- OpenWeatherMap API : Service externe

**Code PlantUML :** Voir fichier `diagramme_deploiement.puml`

---

## 8. Captures d'Écran

### 8.1. Page d'Accueil - Section Villes

La page principale affiche la liste des villes avec possibilité d'ajout et de suppression.

**Fonctionnalités visibles :**
- Tableau des villes avec ID, nom et pays
- Bouton "Ajouter une ville"
- Bouton de suppression pour chaque ville

### 8.2. Section Météo

Affichage des données météo en temps réel pour toutes les villes.

**Fonctionnalités visibles :**
- Cartes météo par ville
- Température, humidité et conditions
- Icônes météo selon les conditions

### 8.3. Section Prévisions

Prévisions météo sur 8 jours pour chaque ville.

**Fonctionnalités visibles :**
- Liste des 8 prochains jours
- Températures min/max
- Conditions météo prévues
- Dates formatées en français

### 8.4. Section Alertes

Affichage des alertes météo actives.

**Fonctionnalités visibles :**
- Alertes par ville
- Types d'alertes (chaleur, froid, pluie)
- Messages descriptifs
- Badges colorés selon le type

### 8.5. Section Historique

Consultation de l'historique météo pour chaque ville.

**Fonctionnalités visibles :**
- Historique récent (10 dernières entrées)
- Dates et heures d'enregistrement
- Températures et conditions historiques
- Affichage par ville

---

## 9. Perspectives d'Évolution

### 9.1. Évolution Fonctionnelle

**Notifications en Temps Réel :**
- Intégration de WebSockets pour les notifications push
- Alertes par email ou SMS pour les conditions extrêmes
- Notifications dans le navigateur

**Cartes Géographiques :**
- Intégration de cartes interactives (Leaflet, Google Maps)
- Visualisation des villes sur une carte
- Affichage des conditions météo directement sur la carte

**Rapports Statistiques :**
- Génération de rapports PDF/Excel
- Statistiques mensuelles et annuelles
- Graphiques de tendances (température, humidité)
- Comparaison entre villes

**Gestion Multi-Pays :**
- Extension à d'autres pays que le Maroc
- Sélection du pays dans l'interface
- Données météo internationales

**Authentification et Multi-Utilisateurs :**
- Système de connexion utilisateur
- Profils personnalisés
- Favoris (villes préférées)
- Préférences utilisateur

### 9.2. Amélioration Technique

**Performance :**
- Mise en cache des données météo (Redis)
- Optimisation des requêtes base de données
- Pagination pour les grandes listes
- Lazy loading des données

**Sécurité :**
- Authentification JWT
- HTTPS pour les communications
- Validation et sanitization des entrées
- Rate limiting sur les APIs

**Monitoring :**
- Intégration de Prometheus et Grafana
- Logs centralisés (ELK Stack)
- Alertes système (santé des services)
- Métriques de performance

**Tests :**
- Tests unitaires complets
- Tests d'intégration
- Tests de charge
- Tests end-to-end

**Déploiement :**
- Containerisation avec Docker
- Orchestration avec Kubernetes
- CI/CD avec Jenkins ou GitLab CI
- Déploiement cloud (AWS, Azure, GCP)

### 9.3. Évolution Organisationnelle

**API Publique :**
- Documentation OpenAPI/Swagger
- Versioning de l'API
- Clés API pour les développeurs externes
- Limites de taux par utilisateur

**Application Mobile :**
- Développement d'applications natives (Android/iOS)
- Application React Native ou Flutter
- Notifications push mobiles
- Géolocalisation automatique

**Intégrations Externes :**
- Intégration avec d'autres services météo
- Webhooks pour les événements
- Export de données vers systèmes externes
- Import de données depuis fichiers CSV/Excel

### 9.4. Bénéfices Attendus

La mise en œuvre de ces évolutions permettrait :

- **Meilleure expérience utilisateur** grâce aux notifications et à l'interface mobile
- **Scalabilité accrue** avec le caching et l'optimisation
- **Sécurité renforcée** avec l'authentification et le chiffrement
- **Maintenabilité améliorée** avec les tests et le monitoring
- **Ouverture à l'écosystème** avec l'API publique et les intégrations

---

## 10. Conclusion Générale

Ce projet de développement d'une plateforme météo distribuée a constitué une expérience formatrice et enrichissante, tant sur le plan technique que pédagogique. La problématique initiale, qui portait sur la mise en place d'une solution moderne et scalable pour la gestion des données météorologiques, a permis de développer une application complète répondant aux besoins réels des utilisateurs.

Sur le plan technique, ce travail a été l'occasion de mobiliser et de renforcer plusieurs compétences : la maîtrise du langage Java 17 et du framework Spring Boot, l'architecture microservices avec Spring Cloud, la découverte de services avec Eureka, la mise en place d'un API Gateway, l'intégration d'APIs externes, la gestion de bases de données avec SQLite, ainsi que le développement frontend moderne avec Tailwind CSS et JavaScript.

L'architecture microservices adoptée a démontré ses avantages : modularité, scalabilité, résilience et maintenabilité. Chaque service peut être développé, testé et déployé indépendamment, facilitant ainsi la collaboration et l'évolution du système.

Sur le plan pédagogique, ce projet a permis d'acquérir une meilleure compréhension du cycle de développement logiciel, depuis la phase de conception de l'architecture, jusqu'au développement, aux tests et à la documentation. Ce travail m'a également sensibilisé à l'importance de la résilience dans les systèmes distribués, avec l'implémentation de circuit breakers, de retry et de fallback mechanisms.

Les fonctionnalités développées (gestion des villes, données météo en temps réel, prévisions 8 jours, alertes automatiques, historique) offrent une base solide pour une application météo complète. L'interface utilisateur moderne et intuitive facilite l'accès aux informations pour les utilisateurs finaux.

Bien que cette première version de l'application ait atteint ses objectifs, des perspectives d'évolution ont été identifiées afin de renforcer la solution : notifications en temps réel, intégration de cartes géographiques, génération de rapports statistiques, développement d'applications mobiles, et ouverture via une API publique.

En conclusion, ce projet a non seulement répondu aux attentes initiales, mais il a également constitué un apport précieux à mon parcours académique et professionnel. Il m'a permis de lier théorie et pratique, tout en développant des compétences clés en architecture distribuée, microservices et développement full-stack qui me seront utiles dans mes futures expériences.

L'architecture microservices, bien que plus complexe à mettre en place qu'une application monolithique, offre des avantages significatifs en termes de scalabilité, maintenabilité et résilience. Ce projet illustre parfaitement comment cette architecture peut être appliquée à un cas d'usage réel, démontrant ainsi sa pertinence dans le développement d'applications modernes.

---

## 11. Extraits de Code

### 11.1. Entité City

```java
package com.meteo.city.model;

import jakarta.persistence.*;

@Entity
@Table(name = "cities")
public class City {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    private String country;
    
    // Constructeurs, getters et setters
}
```

### 11.2. Entité WeatherHistory

```java
package com.meteo.history.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "weather_history")
public class WeatherHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String city;
    private double temperature;
    private double humidity;
    private String condition;
    
    @Column(name = "recorded_at")
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime recordedAt;
    
    // Constructeurs, getters et setters
}
```

### 11.3. CityRepository

```java
package com.meteo.city.repository;

import com.meteo.city.model.City;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CityRepository extends JpaRepository<City, Long> {
    Optional<City> findByName(String name);
}
```

### 11.4. WeatherController avec Prévisions

```java
package com.meteo.weather.controller;

import com.meteo.weather.model.ForecastData;
import com.meteo.weather.model.WeatherData;
import com.meteo.weather.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/weather")
public class WeatherController {
    
    @Autowired
    private WeatherService weatherService;
    
    @GetMapping("/{city}")
    public ResponseEntity<WeatherData> getWeather(@PathVariable("city") String city) {
        WeatherData weather = weatherService.getWeather(city);
        return ResponseEntity.ok(weather);
    }
    
    @GetMapping("/{city}/forecast")
    public ResponseEntity<List<ForecastData>> getForecast(@PathVariable("city") String city) {
        List<ForecastData> forecast = weatherService.getForecast(city);
        return ResponseEntity.ok(forecast);
    }
}
```

### 11.5. Configuration API Gateway

```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: city-service
          uri: lb://city-service
          predicates:
            - Path=/api/cities/**
          filters:
            - StripPrefix=1
        - id: weather-service
          uri: lb://weather-service
          predicates:
            - Path=/api/weather/**
          filters:
            - StripPrefix=1
        - id: alert-service
          uri: lb://alert-service
          predicates:
            - Path=/api/alerts/**
          filters:
            - StripPrefix=1
        - id: history-service
          uri: lb://history-service
          predicates:
            - Path=/api/history/**
          filters:
            - StripPrefix=1
```

### 11.6. Service d'Historique avec Collecte Automatique

```java
@Service
public class HistoryService {
    
    @Autowired
    private WeatherHistoryRepository historyRepository;
    
    @Autowired
    private WeatherServiceClient weatherServiceClient;
    
    @Autowired
    private CityServiceClient cityServiceClient;
    
    @Scheduled(fixedRate = 30000) // Toutes les 30 secondes
    public void collectWeatherData() {
        try {
            List<Map<String, Object>> cities = cityServiceClient.getAllCities();
            
            for (Map<String, Object> city : cities) {
                String cityName = (String) city.get("name");
                WeatherData weather = weatherServiceClient.getWeather(cityName);
                WeatherHistory history = new WeatherHistory(
                    weather.getCity(),
                    weather.getTemperature(),
                    weather.getHumidity(),
                    weather.getCondition()
                );
                historyRepository.save(history);
            }
        } catch (Exception e) {
            System.err.println("Error collecting weather history: " + e.getMessage());
        }
    }
}
```

---

## 12. Bibliographie

### 12.1. Documentation Officielle

1. **Spring Framework**
   - Spring Boot Reference Documentation - https://spring.io/projects/spring-boot
   - Spring Cloud Documentation - https://spring.io/projects/spring-cloud
   - Spring Data JPA Documentation - https://spring.io/projects/spring-data-jpa

2. **Netflix Eureka**
   - Eureka GitHub Repository - https://github.com/Netflix/eureka
   - Spring Cloud Netflix Documentation - https://spring.io/projects/spring-cloud-netflix

3. **SQLite**
   - SQLite Official Website - https://www.sqlite.org/
   - SQLite JDBC Driver - https://github.com/xerial/sqlite-jdbc

4. **OpenWeatherMap API**
   - OpenWeatherMap API Documentation - https://openweathermap.org/api
   - Current Weather Data API - https://openweathermap.org/current
   - 5 Day / 3 Hour Forecast API - https://openweathermap.org/forecast5

### 12.2. Ressources Pédagogiques

5. **Architecture Microservices**
   - Martin Fowler, "Microservices" - https://martinfowler.com/articles/microservices.html
   - Sam Newman, "Building Microservices" (O'Reilly Media)

6. **Java et Spring Boot**
   - Baeldung Spring Tutorials - https://www.baeldung.com/spring-tutorial
   - Java Documentation - https://docs.oracle.com/javase/

7. **Frontend Development**
   - Tailwind CSS Documentation - https://tailwindcss.com/docs
   - Font Awesome Icons - https://fontawesome.com/
   - MDN Web Docs - https://developer.mozilla.org/

### 12.3. Outils et Technologies

8. **Resilience4J**
   - Resilience4J Documentation - https://resilience4j.readme.io/
   - Circuit Breaker Pattern - https://martinfowler.com/bliki/CircuitBreaker.html

9. **Maven**
   - Apache Maven Documentation - https://maven.apache.org/guides/

10. **IntelliJ IDEA**
    - IntelliJ IDEA Documentation - https://www.jetbrains.com/help/idea/

### 12.4. Articles et Tutoriels

11. **Microservices Best Practices**
    - "Microservices Patterns" - Chris Richardson
    - "Designing Data-Intensive Applications" - Martin Kleppmann

12. **Spring Cloud Gateway**
    - Spring Cloud Gateway Reference - https://spring.io/projects/spring-cloud-gateway

---

## Annexes

### Annexe A : Structure du Projet

```
miniProjetJee/
├── eureka-server/          # Service de découverte
├── api-gateway/            # API Gateway + Frontend
├── city-service/           # Gestion des villes
├── weather-service/        # Données météo + Prévisions
├── alert-service/          # Génération d'alertes
├── history-service/        # Historique météo
└── pom.xml                 # POM parent
```

### Annexe B : Ports des Services

- **Eureka Server** : 8761
- **API Gateway** : 8080
- **City Service** : 8082
- **Weather Service** : 8081
- **Alert Service** : 8083
- **History Service** : 8084

### Annexe C : Endpoints API

**City Service :**
- `GET /api/cities` - Liste des villes
- `POST /api/cities` - Créer une ville
- `DELETE /api/cities/{id}` - Supprimer une ville

**Weather Service :**
- `GET /api/weather/{city}` - Données météo actuelles
- `GET /api/weather/{city}/forecast` - Prévisions 8 jours

**Alert Service :**
- `GET /api/alerts/{city}` - Alertes pour une ville

**History Service :**
- `GET /api/history/{city}` - Historique pour une ville
- `GET /api/history` - Tout l'historique

---

**Fin du Rapport**

