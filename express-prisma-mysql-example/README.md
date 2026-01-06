# Exemple – Express + Prisma + MySQL

Petit projet d'exemple pour montrer comment :
- connecter Express à une base **MySQL** via **Prisma**
- faire un CRUD simple sur un modèle `Idea`

## 🧱 Modèle de données

Fichier : `prisma/schema.prisma`

```prisma
model Idea {
  id          Int      @id @default(autoincrement())
  title       String
  description String?
  createdAt   DateTime @default(now())
}
```

Base MySQL : `express_prisma_example`  
Utilisateur : `root`  
Mot de passe : `root`

URL dans `.env` :

```env
DATABASE_URL="mysql://root:root@localhost:3306/express_prisma_example"
```

## ⚙️ Pré-requis

- MySQL en local (par ex. via Docker ou XAMPP/MAMP)
- Une base `express_prisma_example` existante (à créer si besoin)

Exemple avec MySQL en CLI :

```sql
CREATE DATABASE express_prisma_example;
```

## 🚀 Installation

```bash
npm install
```

Initialiser Prisma (générer la DB + client) :

```bash
npx prisma migrate dev --name init
```

> Cela va créer la table `Idea` dans la base `express_prisma_example`.

## ▶️ Lancer l'API

```bash
npm run dev
```

API disponible sur : `http://localhost:3000`

## 🌐 Endpoints

### `GET /`

Simple message de bienvenue.

### `GET /ideas`

Liste toutes les idées.

### `GET /ideas/:id`

Récupère une idée par son identifiant.

### `POST /ideas`

Crée une nouvelle idée.

Body JSON :

```json
{
  "title": "Une idée géniale",
  "description": "Description optionnelle"
}
```

### `PUT /ideas/:id`

Met à jour une idée existante (titre/description).

### `DELETE /ideas/:id`

Supprime une idée




CREATE DATABASE express_prisma_example;

npx prisma migrate dev --name init

npx prisma studio
