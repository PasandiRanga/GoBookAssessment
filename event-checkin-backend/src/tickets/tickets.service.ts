import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ticket, TicketType } from '../Entities/ticket.entity';
import { CheckInLog } from '../Entities/checkin-log.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { CheckInDto } from './dto/check-in.dto';
import { QrCodeService } from '../services/qr-code.service';

@Injectable()
export class TicketsService {
    constructor(
        @InjectRepository(Ticket)
        private ticketsRepository: Repository<Ticket>,
        @InjectRepository(CheckInLog)
        private checkInLogsRepository: Repository<CheckInLog>,
        private qrCodeService: QrCodeService,
    ) { }

    async create(createTicketDto: CreateTicketDto): Promise<Ticket> {
        const qrCode = await this.qrCodeService.generateQrCode(createTicketDto.ticketReference);

        const ticket = this.ticketsRepository.create({
            ...createTicketDto,
            qrCode,
        });

        return this.ticketsRepository.save(ticket);
    }

    async findAll(): Promise<Ticket[]> {
        return this.ticketsRepository.find({
            relations: ['checkInLogs'],
            order: { createdAt: 'DESC' },
        });
    }

    async findByReference(ticketReference: string): Promise<Ticket> {
        const ticket = await this.ticketsRepository.findOne({
            where: { ticketReference },
            relations: ['checkInLogs'],
        });

        if (!ticket) {
            throw new NotFoundException('Ticket not found');
        }

        return ticket;
    }

    async checkIn(checkInDto: CheckInDto): Promise<{ message: string; ticket: Ticket }> {
        const ticket = await this.findByReference(checkInDto.ticketReference);

        if (ticket.isCheckedIn) {
            throw new BadRequestException('Ticket is already checked in');
        }

        // Update ticket status
        ticket.isCheckedIn = true;
        await this.ticketsRepository.save(ticket);

        // Create check-in log
        const checkInLog = this.checkInLogsRepository.create({
            ticket,
            checkedInBy: 'System',
        });
        await this.checkInLogsRepository.save(checkInLog);

        return {
            message: 'Successfully checked in',
            ticket,
        };
    }

    async getDashboardStats() {
        const totalTickets = await this.ticketsRepository.count();
        const checkedInTickets = await this.ticketsRepository.count({
            where: { isCheckedIn: true },
        });

        const ticketsByType = await this.ticketsRepository
            .createQueryBuilder('ticket')
            .select('ticket.ticketType')
            .addSelect('COUNT(*)', 'total')
            .addSelect('SUM(CASE WHEN ticket.isCheckedIn = true THEN 1 ELSE 0 END)', 'checkedIn')
            .groupBy('ticket.ticketType')
            .getRawMany();

        return {
            totalTickets,
            checkedInTickets,
            pendingTickets: totalTickets - checkedInTickets,
            ticketsByType,
        };
    }

    async getQrCodeByReference(ticketReference: string): Promise<{ qrCode: string; ticketReference: string }> {
        const ticket = await this.findByReference(ticketReference);
        return {
            qrCode: ticket.qrCode,
            ticketReference: ticket.ticketReference,
        };
    }

    async seedTickets(): Promise<void> {
        const existingTickets = await this.ticketsRepository.count();
        if (existingTickets > 0) {
            return;
        }

        const sampleTickets = [
            { ticketReference: 'VIP001', ticketType: TicketType.VIP },
            { ticketReference: 'VIP002', ticketType: TicketType.VIP },
            { ticketReference: 'VIP003', ticketType: TicketType.VIP },
            { ticketReference: 'STD001', ticketType: TicketType.STANDARD },
            { ticketReference: 'STD002', ticketType: TicketType.STANDARD },
            { ticketReference: 'STD003', ticketType: TicketType.STANDARD },
            { ticketReference: 'STD004', ticketType: TicketType.STANDARD },
            { ticketReference: 'STD005', ticketType: TicketType.STANDARD },
            { ticketReference: 'STD006', ticketType: TicketType.STANDARD },
            { ticketReference: 'STU001', ticketType: TicketType.STUDENT },
            { ticketReference: 'STU002', ticketType: TicketType.STUDENT },
            { ticketReference: 'STU003', ticketType: TicketType.STUDENT },
            { ticketReference: 'STU004', ticketType: TicketType.STUDENT },
            { ticketReference: 'STU005', ticketType: TicketType.STUDENT },
            { ticketReference: 'STU006', ticketType: TicketType.STUDENT },
        ];

        for (const ticketData of sampleTickets) {
            await this.create(ticketData);
        }
    }
}