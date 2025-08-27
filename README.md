<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

Как запустить? 
----------------------------docker compose -f 'docker-compose.yml' up -d --build 'app'  ---------------------------------


Google sheet - вот ссылка: https://docs.google.com/spreadsheets/d/1X4_SZs_aIpHnchY3bK-wAxiIbGHdOefOq0b9BmQfIDU/edit?usp=sharing . Там можно увидеть обновляющийся результат.

т.к. в тз конретно не было указано по какому коэфиценту сортировать, я выбрала "boxDeliveryCoefExpr".
Если вам нужно будет отсортировать по другому коэфиценту, поменяйте : src\knex\knex.service.ts строка 45.

Можно открыть свагер, у меня по адресу:  http://localhost:3000/docs# там куча ненужных эндпоинтов для тестирования. основной:
POST
/schedule/test-scheduleService  <---

Пожалуйста, перед запуском добавьте secret key из google cloud в корень проекта, и назовите файл key.json он нужен для авторизации в google sheets. Я не стала оставлять свой из соображений безопасности.

Что вообще происходит и как оно должно работать?
1.  getTariffs() - стягивает тарифы за текущую дату
2.  saveWarehouses() - сохраняет все в базу, предварительно подготовив данные. Заменяет "-" на null 
3.  getWarehouses() - получает данные отфлитровав по коэфицентру и текущей дате (в базе при этом хранятся данные за все дни и при желании их можно достать)
4.  updateWarehouseData() - обновляет данные 

в целом все


 
## Project setup

```bash
$ yarn install
```

## Compile and run the project

```bash
# development
$ yarn run start

# watch mode
$ yarn run start:dev

# production mode
$ yarn run start:prod
```

## Run tests

```bash
# unit tests
$ yarn run test

# e2e tests
$ yarn run test:e2e

# test coverage
$ yarn run test:cov
```

```bash
$ yarn install -g @nestjs/mau
$ mau deploy
```
