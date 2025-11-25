import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module';

async function bootstrap() {
  // Adicione o tipo NestFastifyApplication e o adaptador
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter()
  );
  
  // O padrão do Fastify é ouvir apenas em localhost (127.0.0.1). 
  // Para Docker/Deploy, geralmente usa-se '0.0.0.0'
  await app.listen(3000, '0.0.0.0'); 
}
bootstrap();