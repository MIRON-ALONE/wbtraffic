# build stage
FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json yarn.lock ./

#RUN yarn install --production
RUN yarn install --frozen-lockfile

COPY . .

RUN yarn run build

COPY entrypoint.sh ./entrypoint.sh
RUN chmod +x ./entrypoint.sh

ENTRYPOINT ["./entrypoint.sh"]
#CMD ["yarn", "run", "start:prod"]

