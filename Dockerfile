
FROM node:20-bookworm

WORKDIR /app

# System dependencies for native Node modules
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    make \
    g++ \
    pkg-config \
    build-essential \
    libcairo2-dev \
    libpango1.0-dev \
    libpng-dev \
    libjpeg-dev \
    libgif-dev \
    librsvg2-dev \
    && rm -rf /var/lib/apt/lists/*

# Copy package configuration
COPY package.json ./

# Install Node dependencies
RUN npm install --legacy-peer-deps --no-audit --no-fund \
    && npm rebuild sqlite3 --build-from-source \
    && npm cache clean --force

# Copy project files
COPY . .

ENV NODE_ENV=production
ENV PORT=5000

EXPOSE 5000

CMD ["npm", "start"]
