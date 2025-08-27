import { Module } from '@nestjs/common';
import { GooglesheetController } from './googlesheet.controller';
import { GooglesheetService } from './googlesheet.service';
import { KnexModule } from 'src/knex/knex.module';
import { KnexService } from 'src/knex/knex.service';
import { WbModule } from 'src/wb/wb.module';

@Module({
  imports: [KnexModule, WbModule],
  controllers: [GooglesheetController],
  providers: [GooglesheetService, KnexService],
  exports: [GooglesheetService], 
})
export class GooglesheetModule {}
