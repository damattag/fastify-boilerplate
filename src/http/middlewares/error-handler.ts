import type { FastifyInstance } from 'fastify';
import { ZodError, z } from 'zod/v4';
import { UnauthorizedException } from '@/exceptions';
import { BadRequestException } from '@/exceptions/bad-request';

type FastifyErrorHandler = FastifyInstance['errorHandler'];

export const errorHandler: FastifyErrorHandler = (err, _req, res) => {
  if (err instanceof ZodError) {
    return res.status(400).send({
      message: 'Validation error',
      data: z.treeifyError(err),
    });
  }

  if (err instanceof BadRequestException) {
    return res.status(400).send({ message: err.message, data: err.data });
  }

  if (err instanceof UnauthorizedException) {
    return res.status(401).send({ message: err.message, data: err.data });
  }

  console.error(err);

  res.status(500).send({ message: 'Internal server error', data: err });
};
