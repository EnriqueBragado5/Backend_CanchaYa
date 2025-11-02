import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './usuarios/entities/usuario.entity';
import { Cancha } from './canchas/entities/cancha.entity';
import { Deporte } from './deportes/entities/deporte.entity';
import { Reserva } from './reservas/entities/reserva.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '', // tu password
      database: 'reservas_canchas',
      entities: [Usuario, Cancha, Deporte, Reserva],
      synchronize: true, // 🔥 crea tablas automáticamente
    }),
  ],
})
export class AppModule {}
