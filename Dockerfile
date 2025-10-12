FROM node:22.12-alpine

RUN mkdir -p /home/app

WORKDIR /home/app

COPY . .

RUN npm install

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
