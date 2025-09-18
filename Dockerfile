FROM node:22.12

RUN mkdir -p /home/app

WORKDIR /home/app

COPY . .

RUN npm install

RUN npm run build

EXPOSE 3000

WORKDIR /home/app/dist

CMD ["node", "server.js"]
