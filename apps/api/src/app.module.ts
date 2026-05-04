import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { WinstonModule } from 'nest-winston';
import { DatabaseModule } from './shared/database/database.module';
import { RedisModule } from './shared/redis/redis.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { TenantsModule } from './modules/tenants/tenants.module';
import { BookingsModule } from './modules/bookings/bookings.module';
import { ServicesModule } from './modules/services/services.module';
import { EmployeesModule } from './modules/employees/employees.module';
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';
import redisConfig from './config/redis.config';
import jwtConfig from './config/jwt.config';
import r2Config from './config/r2.config';
import sendgridConfig from './config/sendgrid.config';
import googleConfig from './config/google.config';
import { loggerConfig } from './config/logger.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, redisConfig, jwtConfig, r2Config, sendgridConfig, googleConfig],
    }),
    WinstonModule.forRoot(loggerConfig),
    DatabaseModule,
    RedisModule,
    AuthModule,
    UsersModule,
    TenantsModule,
    BookingsModule,
    ServicesModule,
    EmployeesModule,
  ],
})
export class AppModule {}
