FROM node:18-alpine AS base
WORKDIR /app
COPY package.json  ./
RUN npm install

# Étape de développement
FROM base AS dev
WORKDIR /app
COPY . .
CMD ["npm", "run", "dev"]

# Étape de construction
FROM base AS build
WORKDIR /app
COPY --from=base /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Étape de production
FROM node:18-alpine AS prod
WORKDIR /app
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/node_modules ./node_modules

ENV NODE_ENV=production

CMD ["npm", "start"]