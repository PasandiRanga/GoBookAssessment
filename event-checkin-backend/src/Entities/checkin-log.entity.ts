import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne } from 'typeorm';
import { Ticket } from './ticket.entity';

@Entity()
export class CheckInLog {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => Ticket, (ticket) => ticket.checkInLogs)
    ticket: Ticket;

    @CreateDateColumn()
    checkedInAt: Date;

    @Column({ nullable: true })
    checkedInBy: string;
}