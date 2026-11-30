FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
# --host makes the dev server reachable from outside the container
CMD ["npm", "run", "dev", "--", "--host", "--port", "5173"]
