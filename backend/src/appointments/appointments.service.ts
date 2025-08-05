import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(createAppointmentDto: CreateAppointmentDto, userId: number) {
    return this.prisma.appointment.create({
      data: {
        title: createAppointmentDto.title,
        description: createAppointmentDto.description,
        date: new Date(createAppointmentDto.date), // ✅ Convert to Date object
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findAll(userId: number, role: string) {
    if (role === 'ADMIN') {
      return this.prisma.appointment.findMany({
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          date: 'asc',
        },
      });
    }

    return this.prisma.appointment.findMany({
      where: {
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        date: 'asc',
      },
    });
  }

  async findOne(id: number, userId: number, role: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    if (role !== 'ADMIN' && appointment.userId !== userId) {
      throw new ForbiddenException('Access denied');
    }

    return appointment;
  }

  async update(
    id: number,
    updateAppointmentDto: UpdateAppointmentDto,
    userId: number,
    role: string,
  ) {
    const appointment = await this.findOne(id, userId, role);

    // Convert date to Date object only if it's present in the DTO
    const updatedData: any = {
      ...updateAppointmentDto,
    };

    if (updateAppointmentDto.date) {
      updatedData.date = new Date(updateAppointmentDto.date); // ✅ Convert to Date object
    }

    return this.prisma.appointment.update({
      where: { id },
      data: updatedData,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async remove(id: number, userId: number, role: string) {
    const appointment = await this.findOne(id, userId, role);

    return this.prisma.appointment.delete({
      where: { id },
    });
  }
}
