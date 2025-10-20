# Database initialization script
# This file will be executed when the PostgreSQL container starts for the first time

-- Create extensions that might be useful
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create a read-only user for analytics/reporting
CREATE USER membership_readonly WITH PASSWORD 'readonly_password';
GRANT CONNECT ON DATABASE membership_db TO membership_readonly;
GRANT USAGE ON SCHEMA public TO membership_readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO membership_readonly;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO membership_readonly;
