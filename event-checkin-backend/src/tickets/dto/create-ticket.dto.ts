import { IsEnum, IsString, IsNotEmpty } from 'class-validator';
import { TicketType } from '../../Entities/ticket.entity';

export class CreateTicketDto {
    @IsString()
    @IsNotEmpty()
    ticketReference: string;

    @IsEnum(TicketType)
    ticketType: TicketType;
}