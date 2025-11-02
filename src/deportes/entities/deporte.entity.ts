import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Cancha } from '../../canchas/entities/cancha.entity';

@Entity()
export class Deporte {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @OneToMany(() => Cancha, (cancha) => cancha.deporte)
  canchas: Cancha[];
}
