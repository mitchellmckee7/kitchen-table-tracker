# Kitchen Table Tracker

This is a React app used to track and view stats on your local metagame for Commander. Currently, this is just a proof of concept, but the planned architecture is as follows:

## Tech Stack

### Front-end
- React app currently hosted on an S3 Bucket. Planned implementation of AWS CloudFront or AWS Amplify.

### Middle-Tier
- Amazon API Gateway – Exposes REST API endpoints and routes HTTP requests to Lambda functions.

### Back-end
- AWS Lambda – Serverless backend functions for handling CRUD requests with the database.

### Database
- Amazon RDS – Relational database in the cloud.
  - `Metagames` – Stores metagame information.
  - `Games` – Stores game history and player information.
  - `Decks` – Stores deck information and decklists.
  - `Tags` – Stores custom tags associated with games.

---

## Database Schema

The application uses a relational database hosted on Amazon RDS with four primary tables: `Metagames`, `Games`, `Decks`, and `Tags`.

### Metagames
Stores information about individual metagames.

| Column | Type | Description |
| --- | --- | --- |
| `id` | INT (PK) | Primary key |
| `name` | VARCHAR | Metagame name |
| `color` | VARCHAR | Custom color |
| `image` | VARCHAR | Custom Image URL |
| `description` | TEXT | Metagame description |

### Games
Stores individual games associated with a metagame.

| Column | Type | Description |
| --- | --- | --- |
| `id` | INT (PK) | Primary key |
| `metagame` | INT (FK) | References `Metagames.id` |
| `winner` | INT | Seat Number of Winner |
| `seat1` | VARCHAR | Player seated at seat 1 |
| `seat2` | VARCHAR | Player seated at seat 2 |
| `seat3` | VARCHAR | Player seated at seat 3 |
| `seat4` | VARCHAR | Player seated at seat 4 |
| `calendar` | DATE | Game date (YYYY-MM-DD) |
| `minutes` | INT | Game duration in minutes |
| `description` | TEXT | Game description |

### Decks
Stores deck information associated with a metagame.

| Column | Type | Description |
| --- | --- | --- |
| `id` | INT (PK) | Primary key |
| `metagame` | INT (FK) | References `Metagames.id` |
| `name` | VARCHAR | Deck name |
| `color` | VARCHAR | Custom color |
| `image` | VARCHAR | Custom Image URL |
| `decklist` | VARCHAR | Custom Decklist URL |
| `description` | TEXT | Deck description |

### Tags
Stores tags associated with individual games.

| Column | Type | Description |
| --- | --- | --- |
| `id` | INT (PK) | Primary key |
| `gameId` | INT (FK) | References `Games.id` |
| `name` | VARCHAR | Tag name |

### Database Relationships
- One Metagame can have multiple Games.
- One Metagame can have multiple Decks.
- One Game can have multiple Tags.
- Each Game belongs to one Metagame.
- Each Deck belongs to one Metagame.
- Each Tag belongs to one Game.

---

## API Architecture

The application follows a serverless architecture using AWS services.

```text
React Frontend
      |
      | HTTP Requests
      v
Amazon API Gateway
      |
      | Routes Requests
      v
AWS Lambda Functions
      |
      | SQL Queries
      v
Amazon RDS
      |
      +-- Metagames
      +-- Games
      +-- Decks
      +-- Tags
```

### API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/metagames/{id}` | Retrieve a specific metagame |
| GET | `/decks/{id}` | Retrieve a specific deck |
