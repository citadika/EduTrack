import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { StudentsModule } from './students/students.module';
import { ClassesModule } from './classes/classes.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { PaymentsModule } from './payments/payments.module';
import { InvoicesModule } from './invoices/invoices.module';
import { PdfModule } from './pdf/pdf.module';
import { ReceiptsModule } from './receipts/receipts.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { AttendancesModule } from './attendances/attendances.module';
import { TeachersModule } from './teachers/teachers.module';
import { ParentsModule } from './parents/parents.module';
import { GradesModule } from './grades/grades.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UsersModule,
    StudentsModule,
    ClassesModule,
    EnrollmentsModule,
    PaymentsModule,
    InvoicesModule,
    PdfModule,
    ReceiptsModule,
    DashboardModule,
    AttendancesModule,
    TeachersModule,
    ParentsModule,
    GradesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}