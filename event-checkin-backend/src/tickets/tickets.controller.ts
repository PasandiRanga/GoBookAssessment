import { Controller, Get, Post, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { CheckInDto } from './dto/check-in.dto';

@Controller('tickets')
export class TicketsController {
    constructor(private readonly ticketsService: TicketsService) { }

    @Post()
    create(@Body() createTicketDto: CreateTicketDto) {
        return this.ticketsService.create(createTicketDto);
    }

    @Get()
    findAll() {
        return this.ticketsService.findAll();
    }

    @Get('dashboard')
    getDashboard() {
        return this.ticketsService.getDashboardStats();
    }

    @Get(':reference')
    findOne(@Param('reference') reference: string) {
        return this.ticketsService.findByReference(reference);
    }

    @Post('check-in')
    @HttpCode(HttpStatus.OK)
    checkIn(@Body() checkInDto: CheckInDto) {
        return this.ticketsService.checkIn(checkInDto);
    }

    @Get(':reference/qr-code')
    async getQrCode(@Param('reference') reference: string) {
        return this.ticketsService.getQrCodeByReference(reference);
    }

    @Post('seed')
    @HttpCode(HttpStatus.OK)
    seedTickets() {
        return this.ticketsService.seedTickets();
    }
}