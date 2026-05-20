FROM node:20-alpine AS builder

ARG ADMIN_PASSWORD=admin
ENV ADMIN_PASSWORD=$ADMIN_PASSWORD

WORKDIR /app

# + dependencies
COPY package*.json ./

RUN npm install

# copy source
COPY . .

# build 
RUN npm run build


FROM node:20-alpine

WORKDIR /app

# copy dependencies
COPY package*.json ./
RUN npm install --production

# copy build and server
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.js ./

# data volume
RUN mkdir data

# expose
EXPOSE 3000

# start 
CMD ["node", "server.js"]