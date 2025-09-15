// src/tickets/tickets.service.ts
import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateTicketDto } from "./dto/create-ticket.dto";

@Injectable()
export class TicketsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTicketDto, ownerId: string) {
    return this.prisma.ticket.create({
      data: { ...dto, ownerId },
    });
  }

  async findAll() {
    return this.prisma.ticket.findMany({
      include: {
        owner: { select: { id: true, email: true, name: true } },
        assignee: true,
      },
    });
  }

  async findOne(id: string) {
    const ticket = await this.prisma.ticket.findUnique({ where: { id } });
    if (!ticket) throw new NotFoundException("Ticket not found");
    return ticket;
  }

  async update(
    id: string,
    data: Partial<CreateTicketDto & { status?: string; assigneeId?: string }>,
  ) {
    return this.prisma.ticket.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.ticket.delete({ where: { id } });
  }
}
