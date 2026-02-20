import type { FastifyInstance } from 'fastify';

import { authenticateWithPasswordRoute } from './auth/authenticate-with-password';
import { createAccountRoute } from './auth/create-account';
import { getProfileRoute } from './auth/get-profile';
import { refreshRoute } from './auth/refresh';
import { requestPasswordRecoverRoute } from './auth/request-password-recover';
import { resetPasswordRoute } from './auth/reset-password';


function routesV1(app: FastifyInstance) {
  createAccountRoute(app);
  authenticateWithPasswordRoute(app);
  requestPasswordRecoverRoute(app);
  resetPasswordRoute(app);
  refreshRoute(app);
  getProfileRoute(app);
}

export default routesV1;
