import fastifyCookie from '@fastify/cookie';
import fastifyCors from '@fastify/cors';
import fastifyJwt from '@fastify/jwt';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { fastify } from 'fastify';
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod';
import { SwaggerTheme, SwaggerThemeNameEnum } from 'swagger-themes';
import { env } from '@/lib/env';
import { authMiddleware } from './middlewares/auth';
import { errorHandler } from './middlewares/error-handler';
import { refreshTokenMiddleware } from './middlewares/refresh-token';
import routesV1 from './routes';
import 'dotenv/config';

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setSerializerCompiler(serializerCompiler);
app.setValidatorCompiler(validatorCompiler);

app.register(fastifyCors);

app.register(swagger, {
  openapi: {
    info: {
      title: 'Fastify Boilerplate API',
      description: 'Fastify Boilerplate API',
      version: '1.0.0',
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  transform: jsonSchemaTransform,
});

const theme = new SwaggerTheme();
const content = theme.getBuffer(SwaggerThemeNameEnum.DRACULA);

app.register(swaggerUi, {
  routePrefix: '/docs',
  uiConfig: {
    docExpansion: 'none',
    deepLinking: false,
    persistAuthorization: true,
  },
  theme: {
    css: [{ filename: 'theme.css', content }],
  },
});

app.get('/', (_, res) => {
  res.send("It's alive!");
});

app.register(fastifyJwt, {
  secret: env.ACCESS_TOKEN_SECRET,
});
app.register(fastifyCookie, {
  secret: env.COOKIES_SECRET,
});

// Middlewares
app.register(refreshTokenMiddleware);
app.register(authMiddleware);

app.setErrorHandler(errorHandler);

app.register(routesV1, { prefix: '/v1' });

app.listen(
  {
    port: env.SERVER_PORT,
    host: '0.0.0.0',
  },
  (err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    console.log(`🚀 Server running on http://localhost:${env.SERVER_PORT}`);
  },
);
