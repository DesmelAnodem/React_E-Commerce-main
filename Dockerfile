# Multi-stage build for E-Commerce Frontend
# Stage 1: Build the React application
FROM node:18-alpine AS build

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production --silent

# Copy source code
COPY . .

# Build arguments for version
ARG REACT_APP_VERSION=v1.0.0-blue
ARG REACT_APP_ENV=blue

# Set environment variables for build
ENV REACT_APP_VERSION=$REACT_APP_VERSION
ENV REACT_APP_ENV=$REACT_APP_ENV

# Build the application
RUN npm run build

# Stage 2: Serve with Nginx (optimized for Cameroon's bandwidth)
FROM nginx:alpine

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy built files from previous stage
COPY --from=build /app/build /usr/share/nginx/html

# Add version file for blue/green deployment tracking
COPY src/version.js /usr/share/nginx/html/static/js/

# Expose port 80
EXPOSE 80

# Health check for Kubernetes liveness/readiness probes
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
