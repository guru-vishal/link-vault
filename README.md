# LinkVault – Your Personal Knowledge Vault

LinkVault is a full-stack bookmark and knowledge management application that helps users save, organize, categorize, and retrieve useful online resources from a single platform.

Instead of keeping important links scattered across browser bookmarks, notes, and messages, LinkVault provides a centralized workspace with collections, tags, search, filtering, analytics, and public collection sharing.

## Key Features

- **Authentication:** Secure user registration and login using JWT, HTTP-only cookies, and password hashing.
- **Bookmark Management:** Create, view, update, delete, favorite, archive, and track reading progress.
- **Collections:** Organize bookmarks into custom collections with private and public visibility.
- **Tag Management:** Create, edit, color-code, and assign tags to bookmarks.
- **Search and Filtering:** Search resources and filter by collections, tags, favorites, archive status, and reading status.
- **Metadata Extraction:** Automatically retrieve website titles, descriptions, domains, and favicons.
- **Dashboard Analytics:** View bookmark statistics, reading progress, activity, popular tags, and collections.
- **Public Sharing:** Share collections through unique links without requiring visitors to log in.
- **Responsive Interface:** Access LinkVault across desktop and mobile devices.

## Live Deployment

- **Frontend:** https://link-vault-client.vercel.app/
- **Backend API:** https://link-vault-server.vercel.app/

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Routing | React Router |
| UI Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs, HTTP-only cookies |
| API Communication | Axios |
| Data Visualization | Recharts |
| Validation | Express Validator |
| Security | Helmet, CORS, express-rate-limit, CSRF origin validation |
| Metadata Extraction | Axios, Cheerio, ipaddr.js |
| Backend Testing | Jest, Supertest, MongoDB Memory Server |
| Frontend Testing | Vitest, React Testing Library |
| Deployment | Vercel |

## System Architecture

LinkVault follows a modular monolithic architecture with a React frontend, Express.js backend, and MongoDB database.

### Architecture Overview

```text
                 USER
                  |
                  v
          React + Vite Frontend
                  |
             Axios (HTTP)
                  |
                  v
          Express.js Backend
                  |
       +----------+----------+
       |          |          |
       v          v          v
  Middleware  Controllers  Validators
       |          |
       |          v
       |       Services
       |          |
       +----------+
                  |
                  v
             Mongoose ODM
                  |
                  v
             MongoDB Atlas
```

### Backend Architecture

The backend follows a layered structure:

- **Routes:** Define API endpoints and connect them to middleware and controllers.
- **Middleware:** Handle authentication, validation, security, rate limiting, and errors.
- **Controllers:** Process HTTP requests and construct API responses.
- **Services:** Contain business logic and database operations.
- **Models:** Define MongoDB document structures using Mongoose.
- **Validators:** Validate request parameters, query strings, and request bodies.

### Frontend Architecture

The frontend uses reusable React components and separates responsibilities into:

- Pages and layouts
- Reusable UI components
- Authentication context
- API service modules
- Custom hooks and utilities

### Request Lifecycle

1. A user interacts with the React application.
2. Axios sends an HTTP request to the Express API.
3. Middleware performs security, authentication, and validation checks.
4. The controller invokes the appropriate service.
5. The service interacts with MongoDB through Mongoose.
6. The backend returns a structured JSON response.
7. React updates the interface with the returned data.

## Database Design

LinkVault uses MongoDB Atlas with Mongoose schemas.

### Collections

**1. Users**

Stores registered user accounts.

| Field | Description |
|---|---|
| name | User's display name |
| email | Unique email address |
| password | Bcrypt-hashed password |
| avatarUrl | Optional profile image |
| createdAt | Account creation timestamp |
| updatedAt | Last update timestamp |

**2. Bookmarks**

Stores saved online resources.

| Field | Description |
|---|---|
| user | Reference to the owning user |
| title | Bookmark title |
| url | Resource URL |
| description | Resource description |
| domain | Website domain |
| faviconUrl | Website favicon |
| collection | Optional collection reference |
| tags | Array of tag references |
| isFavorite | Favorite status |
| isArchived | Archive status |
| readingStatus | Unread, Reading, or Completed |

**3. Collections**

Groups related bookmarks.

| Field | Description |
|---|---|
| user | Reference to the owning user |
| name | Collection name |
| description | Collection description |
| visibility | Private or Public |
| shareId | Unique public sharing identifier |

**4. Tags**

Categorizes bookmarks.

| Field | Description |
|---|---|
| user | Reference to the owning user |
| name | Tag name |
| color | Hexadecimal color code |

### Entity Relationships

- One user can own multiple bookmarks.
- One user can create multiple collections.
- One user can create multiple tags.
- One collection can contain multiple bookmarks.
- A bookmark can belong to zero or one collection.
- A bookmark can have multiple tags.
- A tag can be associated with multiple bookmarks.

All private bookmark, collection, and tag operations are scoped to the authenticated user's ID to enforce ownership.

## API Documentation

**Base URL:** `https://link-vault-server.vercel.app/api`

All private endpoints require authentication through an HTTP-only JWT cookie.

Standard response structure:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}
```

### 1. Authentication – `/auth`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | Public |
| POST | `/auth/login` | Authenticate user | Public |
| GET | `/auth/me` | Get current user | Private |
| POST | `/auth/logout` | Log out user | Private |

### 2. Bookmarks – `/bookmarks`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/bookmarks` | Create bookmark |
| GET | `/bookmarks` | Get bookmarks with search and filters |
| GET | `/bookmarks/:id` | Get a bookmark |
| PUT | `/bookmarks/:id` | Update bookmark |
| DELETE | `/bookmarks/:id` | Delete bookmark |
| PATCH | `/bookmarks/:id/favorite` | Toggle favorite |
| PATCH | `/bookmarks/:id/archive` | Toggle archive |
| PATCH | `/bookmarks/:id/reading-status` | Update reading status |
| POST | `/bookmarks/metadata` | Preview website metadata |

### 3. Collections – `/collections`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/collections` | Create collection |
| GET | `/collections` | Get user's collections |
| GET | `/collections/:id` | Get a collection |
| PUT | `/collections/:id` | Update collection |
| DELETE | `/collections/:id` | Delete collection |
| PATCH | `/collections/:id/visibility` | Update visibility |

### 4. Tags – `/tags`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tags` | Create tag |
| GET | `/tags` | Get user's tags |
| GET | `/tags/:id` | Get a tag |
| PUT | `/tags/:id` | Update tag |
| DELETE | `/tags/:id` | Delete tag |

### 5. Dashboard – `/dashboard`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/overview` | Get dashboard statistics |
| GET | `/dashboard/reading-status` | Get reading status distribution |
| GET | `/dashboard/activity` | Get bookmark activity |
| GET | `/dashboard/top-tags` | Get most-used tags |
| GET | `/dashboard/top-collections` | Get popular collections |

### 6. Public Sharing – `/public`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/public/collections/:shareId` | View a public collection | Public |

### Query Parameters

The bookmark listing endpoint supports:

- `search` – Search bookmark titles, descriptions, URLs, and domains.
- `collection` – Filter by collection ID.
- `tag` – Filter by tag ID.
- `isFavorite` – Filter favorite bookmarks.
- `isArchived` – Filter archived bookmarks.
- `readingStatus` – Filter by reading status.
- `sortBy` – Select a supported sorting field.
- `order` – Ascending or descending order.
- `page` – Pagination page number.
- `limit` – Number of results per page.

**Note:** Private endpoints enforce authentication and resource ownership. Public collection endpoints expose only intentionally shared, non-archived bookmark information.

## Getting Started

Follow these instructions to run LinkVault locally.

### Prerequisites

Install the following:

- Node.js (LTS recommended)
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone "https://github.com/guru-vishal/link-vault.git"
cd link-vault
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
NODE_ENV=development
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=15m
JWT_COOKIE_MAX_AGE_MS=900000

CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend will run at:

`http://localhost:5173`

### 4. Environment Variables

| Variable | Description |
|---|---|
| NODE_ENV | Application environment |
| PORT | Backend server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign JWT tokens |
| JWT_EXPIRES_IN | JWT expiration duration |
| JWT_COOKIE_MAX_AGE_MS | Authentication cookie lifetime in milliseconds |
| CLIENT_URL | Frontend origin allowed by the backend |
| VITE_API_URL | Backend API base URL used by the frontend |

### Important Security Notes

- Never commit `.env` files or expose credentials.
- Generate a strong, random JWT secret.
- Use separate environment configurations for development and production.
- Configure the frontend URL correctly in `CLIENT_URL`.
- Use HTTPS for production deployments.
- Do not share database credentials or JWT secrets publicly.

## Testing

LinkVault includes backend API tests and frontend component and integration tests.

### Backend Testing

**Tools:** Jest, Supertest, MongoDB Memory Server.

Run backend tests:

```bash
cd server
npm test
```

Backend tests cover:

- User registration and authentication
- Password validation
- Bookmark operations and ownership isolation
- Collection operations
- Tag operations
- Public collection access
- Dashboard APIs
- CSRF origin validation

### Frontend Testing

**Tools:** Vitest and React Testing Library.

Run frontend tests:

```bash
cd client
npm test -- --run
```

Frontend tests cover:

- Authentication context and route guards
- Login and registration pages
- Bookmark components and pages
- Collection components and pages
- Public collection pages
- Application routing

### Verified Test Results

| Test Suite | Tests Passed |
|---|---:|
| Backend | 34 |
| Frontend | 123 |
| **Total** | **157** |

The above results represent previously completed test runs. Run the test commands again to reproduce them.

## Deployment

LinkVault is deployed using Vercel.

### Production URLs

| Component | URL |
|---|---|
| Frontend | https://link-vault-client.vercel.app/ |
| Backend | https://link-vault-server.vercel.app/ |
| Health Check | https://link-vault-server.vercel.app/api/health |

### Deployment Configuration

**Frontend**
- Deployed as a Vite application.
- Configured with the `VITE_API_URL` environment variable.
- Uses Axios with credentials enabled for cookie-based authentication.

**Backend**
- Deployed as an Express application on Vercel.
- Connected to MongoDB Atlas.
- Uses environment variables for database connectivity, authentication, and CORS configuration.
- Configured with HTTP-only, Secure cookies and production cross-origin settings.

### Production Verification

The deployed application was manually tested for:

- Authentication and session persistence
- Bookmark, collection, and tag operations
- Public collection sharing and access revocation
- Protected API endpoints
- Invalid credentials and request validation
- API rate limiting
- CSRF origin validation
- Health checks and database connectivity

## Known Limitations and Future Improvements

Potential areas for further development include:

- **Advanced Search:** Introduce MongoDB Atlas Search for more scalable full-text search.
- **Distributed Rate Limiting:** Integrate a shared store such as Redis to coordinate rate limits across serverless instances.
- **Authentication Enhancements:** Add email verification, password recovery, and optional multi-factor authentication.
- **Bookmark Import and Export:** Support bulk import and export of bookmarks.
- **Collaboration:** Introduce collaborative collections and granular sharing permissions.
- **Performance:** Add caching and further optimize database queries as usage grows.
- **Analytics:** Expand dashboard insights with additional usage and reading trends.

## Application Screenshots

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Bookmarks
![Bookmarks](docs/screenshots/bookmarks.png)

### Collections
![Collections](docs/screenshots/collections.png)

### Tags
![Tags](docs/screenshots/tags.png)

### Public Collection
![Public Collection](docs/screenshots/public-collection.png)

### Authentication

| Login | Register |
|---|---|
| ![Login](docs/screenshots/login.png) | ![Register](docs/screenshots/register.png) |