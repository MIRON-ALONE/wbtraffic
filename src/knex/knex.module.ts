import { Module, Global } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Knex from 'knex';
import { KnexService } from './knex.service';

@Global()
@Module({
  providers: [
    {
      provide: 'KNEX_CONNECTION', 
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return Knex({
          client: 'pg',
          connection: {
            host: configService.get<string>('DB_HOST'),
            user: configService.get<string>('DB_USER'),
            password: configService.get<string>('DB_PASSWORD'),
            database: configService.get<string>('DB_DATABASE'),
            port: parseInt(configService.get<string>('DB_PORT') || '5432', 10),
            //ssl: { rejectUnauthorized: false },
          },
        });
      },
    },
    KnexService,
  ],
exports: ['KNEX_CONNECTION', KnexService], 
})
export class KnexModule { }
