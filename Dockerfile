# Use the exact Playwright version matching package.json
FROM mcr.microsoft.com/playwright:v1.62.1-noble

WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json ./
RUN npm ci && npm cache clean --force

# Copy application source code and tests
COPY . .

# Default to running visual regression tests (override for --update-snapshots or test:e2e)
CMD ["npm", "run", "test:visual"]
