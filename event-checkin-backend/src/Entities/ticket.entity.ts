import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToMany } from 'typeorm';
import { CheckInLog } from './checkin-log.entity';

export enum TicketType {
  VIP = 'VIP',
  STANDARD = 'Standard',
  STUDENT = 'Student',
}

@Entity()
export class Ticket {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  ticketReference: string;

  @Column({
    type: 'enum',
    enum: TicketType,
  })
  ticketType: TicketType;

  @Column()
  qrCode: string;

  @Column({ default: false })
  isCheckedIn: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => CheckInLog, (checkInLog) => checkInLog.ticket)
  checkInLogs: CheckInLog[];
}