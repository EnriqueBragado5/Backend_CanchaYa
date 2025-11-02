import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Deporte } from '../../deportes/entities/deporte.entity';
import { Reserva } from '../../reservas/entities/reserva.entity';

@Entity()
export class Cancha {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column('decimal', { precision: 10, scale: 2 })
  precio: number;

  @ManyToOne(() => Deporte, (deporte) => deporte.canchas, { eager: true })
  deporte: Deporte;

  @OneToMany(() => Reserva, (reserva) => reserva.cancha)
  reservas: Reserva[];
}
