FROM node:20-alpine AS builder

WORKDIR /app

# + dependencies
COPY package*.json ./

RUN npm install

# copy source
COPY . .

# build 
RUN npm run build


FROM nginx:stable-alpine

# - default nginx files
RUN rm -rf /usr/share/nginx/html/*

# copy
COPY --from=builder /app/dist /usr/share/nginx/html

# expose
EXPOSE 80

# start 
CMD ["nginx", "-g", "daemon off;"]