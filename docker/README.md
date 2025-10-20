# Docker Configuration for Membership Website

This directory contains Docker configurations for running the membership website with PostgreSQL and Redis databases.

## Quick Start

### 1. Database Only (Recommended for Development)

Start just the database services:

```bash
# Start PostgreSQL and Redis
npm run docker:db

# Or manually
docker-compose up postgres redis -d
```

Then run your Next.js app locally:

```bash
npm run dev
```

### 2. Full Development Environment

Run everything in Docker with hot reload:

```bash
npm run docker:dev
```

### 3. Production Environment

Deploy the full stack:

```bash
npm run docker:prod
```

## Configuration Files

### `docker-compose.yml`
Basic setup with PostgreSQL and Redis for local development.

### `docker-compose.dev.yml`
Development environment with hot reload and volume mounting.

### `docker-compose.prod.yml`
Production-ready setup with Nginx reverse proxy and SSL.

### `Dockerfile`
Production-optimized image for the Next.js application.

### `Dockerfile.dev`
Development image with hot reload support.

## Environment Variables

Copy `docker/env.example` to `.env` and configure:

```bash
cp docker/env.example .env
```

Required variables:
- `POSTGRES_PASSWORD`: Database password
- `NEXTAUTH_SECRET`: NextAuth.js secret key
- `STRIPE_SECRET_KEY`: Stripe secret key
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook secret

## Database Setup

### Initial Setup

1. Start the database:
   ```bash
   npm run docker:db
   ```

2. Generate Prisma client:
   ```bash
   npm run db:generate
   ```

3. Push database schema:
   ```bash
   npm run db:push
   ```

### Database Access

Connect to PostgreSQL:
```bash
# Using psql
psql -h localhost -p 5432 -U membership_user -d membership_db

# Using Docker
docker exec -it membership-postgres psql -U membership_user -d membership_db
```

### Database Management

View database with Prisma Studio:
```bash
npm run db:studio
```

## Production Deployment

### 1. SSL Certificates

Place your SSL certificates in `docker/nginx/ssl/`:
- `cert.pem` - SSL certificate
- `key.pem` - Private key

### 2. Environment Configuration

Set production environment variables in `.env`:
```env
NEXTAUTH_URL=https://yourdomain.com
POSTGRES_PASSWORD=your_secure_production_password
STRIPE_SECRET_KEY=sk_live_...
```

### 3. Deploy

```bash
npm run docker:prod
```

## Monitoring and Logs

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f app
docker-compose logs -f postgres
```

### Health Checks

- Application: `http://localhost:3000/api/health`
- Database: Built-in PostgreSQL health check
- Redis: Built-in Redis ping check

## Backup and Restore

### Database Backup

```bash
# Create backup
docker exec membership-postgres pg_dump -U membership_user membership_db > backup.sql

# Restore backup
docker exec -i membership-postgres psql -U membership_user membership_db < backup.sql
```

### Volume Backup

```bash
# Backup volumes
docker run --rm -v membership-website_postgres_data:/data -v $(pwd):/backup alpine tar czf /backup/postgres-backup.tar.gz -C /data .
```

## Troubleshooting

### Common Issues

1. **Port conflicts**: Change ports in docker-compose files
2. **Permission issues**: Ensure Docker has proper permissions
3. **Database connection**: Check DATABASE_URL in environment variables

### Reset Everything

```bash
npm run docker:clean
```

### Debug Mode

Run with debug logging:
```bash
DEBUG=* npm run docker:dev
```

## Security Considerations

### Production Security

1. **Change default passwords**
2. **Use strong SSL certificates**
3. **Enable firewall rules**
4. **Regular security updates**
5. **Monitor logs for suspicious activity**

### Network Security

- Services communicate through internal Docker networks
- Only necessary ports are exposed
- Nginx provides rate limiting and security headers

## Performance Optimization

### Database Optimization

- PostgreSQL is configured with optimized settings
- Connection pooling is enabled
- Regular VACUUM and ANALYZE operations

### Application Optimization

- Multi-stage Docker build reduces image size
- Static files are cached by Nginx
- Gzip compression is enabled

## Scaling

### Horizontal Scaling

To scale the application:

1. Use a load balancer (HAProxy, Nginx)
2. Deploy multiple app instances
3. Use external PostgreSQL and Redis services
4. Implement session storage in Redis

### Vertical Scaling

Increase resources in docker-compose.prod.yml:

```yaml
services:
  app:
    deploy:
      resources:
        limits:
          memory: 2G
          cpus: '1.0'
```
