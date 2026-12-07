# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the application
ARG WRAPPED_BASE_PATH=
RUN npm run build

# Production stage
FROM node:20-alpine AS production

WORKDIR /app

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S sveltekit -u 1001

# Copy built application
COPY --from=builder --chown=sveltekit:nodejs /app/build ./build
COPY --from=builder --chown=sveltekit:nodejs /app/package*.json ./
COPY --from=builder --chown=sveltekit:nodejs /app/node_modules ./node_modules

# Create static/music directory for volume mounting
RUN mkdir -p /app/static/music && chown -R sveltekit:nodejs /app/static

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0
ARG WRAPPED_BASE_PATH=
ENV WRAPPED_BASE_PATH=$WRAPPED_BASE_PATH

# Switch to non-root user
USER sveltekit

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=10s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider "http://127.0.0.1:3000${WRAPPED_BASE_PATH}/" || exit 1

# Give slower CDN connections time to establish before trying another address.
CMD ["node", "--network-family-autoselection-attempt-timeout=3500", "build"]
