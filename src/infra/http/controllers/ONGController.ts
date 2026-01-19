import { FastifyRequest, FastifyReply } from 'fastify';
import {
  RegisterONGUseCase,
  LoginONGUseCase,
  GetONGDetailsUseCase,
} from '../../../application/use-cases/ONGUseCases';
import { ApplicationError } from '../../../application/errors/ApplicationErrors';

export class ONGController {
  constructor(
    private registerONGUseCase: RegisterONGUseCase,
    private loginONGUseCase: LoginONGUseCase,
    private getONGDetailsUseCase: GetONGDetailsUseCase
  ) {}

  async register(request: FastifyRequest, reply: FastifyReply) {
    try {
      const {
        name,
        email,
        password,
        confirmPassword,
        address,
        city,
        state,
        postalCode,
        whatsapp,
      } = request.body as any;

      const ong = await this.registerONGUseCase.execute(
        name,
        email,
        password,
        confirmPassword,
        address,
        city,
        state,
        postalCode,
        whatsapp
      );

      return reply.status(201).send({
        id: ong.id,
        name: ong.name,
        email: ong.email,
        address: ong.address,
        city: ong.city,
        state: ong.state,
        postalCode: ong.postalCode,
        whatsapp: ong.whatsapp,
      });
    } catch (error) {
      if (error instanceof ApplicationError) {
        return reply.status(error.statusCode).send({ error: error.message });
      }
      return reply.status(500).send({ error: 'Internal server error' });
    }
  }

  async login(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { email, password } = request.body as any;

      const ong = await this.loginONGUseCase.execute(email, password);

      return reply.send({
        id: ong.id,
        name: ong.name,
        email: ong.email,
        address: ong.address,
        city: ong.city,
        state: ong.state,
        postalCode: ong.postalCode,
        whatsapp: ong.whatsapp,
      });
    } catch (error) {
      if (error instanceof ApplicationError) {
        return reply.status(error.statusCode).send({ error: error.message });
      }
      return reply.status(500).send({ error: 'Internal server error' });
    }
  }

  async getDetails(request: FastifyRequest, reply: FastifyReply) {
    try {
      const { id } = request.params as any;

      const ong = await this.getONGDetailsUseCase.execute(id);

      return reply.send({
        id: ong.id,
        name: ong.name,
        email: ong.email,
        address: ong.address,
        city: ong.city,
        state: ong.state,
        postalCode: ong.postalCode,
        whatsapp: ong.whatsapp,
      });
    } catch (error) {
      if (error instanceof ApplicationError) {
        return reply.status(error.statusCode).send({ error: error.message });
      }
      return reply.status(500).send({ error: 'Internal server error' });
    }
  }
}
