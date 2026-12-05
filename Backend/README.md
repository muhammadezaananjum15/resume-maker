# Backend deployment

## Required environment variables

- `MONGO_URI`: MongoDB connection string for the application's database.
- `JWT_SECRET`: long, random secret used to sign login cookies. Keep it private and consistent across backend instances.
- `FRONTEND_URL`: comma-separated list of exact frontend origins when the UI is hosted on a different domain.

Optional MongoDB connection settings are `MONGO_SERVER_SELECTION_TIMEOUT_MS`, `MONGO_CONNECT_TIMEOUT_MS`, `MONGO_SOCKET_TIMEOUT_MS`, and `MONGO_MAX_POOL_SIZE`.

## Database availability

The API reconnects when MongoDB disconnects and returns HTTP 503 with code `DATABASE_UNAVAILABLE` when the database cannot be reached. `GET /api/health` is a liveness check and reports the current database connection state in its JSON response.

The application can recover from a provider pause, but it cannot change the hosting provider's cluster auto-pause or suspension policy. For uninterrupted account creation, configure the database project/plan to keep the cluster available and allow this backend's network access. If using an auto-pausing cluster, the first request after a pause may be delayed or receive a temporary 503 while the provider resumes it; retry after the cluster is available.
