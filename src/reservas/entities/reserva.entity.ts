import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity';
import { Cancha } from '../../canchas/entities/cancha.entity';

@Entity()
export class Reserva {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  fecha: string;

  @Column({ type: 'time' })
  hora: string;

  @ManyToOne(() => Usuario, (usuario) => usuario.reservas, { eager: true })
  usuario: Usuario;

  @ManyToOne(() => Cancha, (cancha) => cancha.reservas, { eager: true })
  cancha: Cancha;
}
