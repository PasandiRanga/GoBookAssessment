// filepath: e:\MyEvent\event-checkin-backend\src\tickets\tickets.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TicketsService } from './tickets.service';
import { TicketsController } from './tickets.controller';
import { Ticket } from '../Entities/ticket.entity';
import { CheckInLog } from '../Entities/checkin-log.entity';
import { QrCodeService } from '../services/qr-code.service';

@Module({
  imports: [TypeOrmModule.forFeature([Ticket, CheckInLog])],
  controllers: [TicketsController],
  providers: [TicketsService, QrCodeService],
})
export class TicketsModule {}