import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  /* Variavel de ambiente (Colocar no fuso horario Brasileiro) */
  process.env.TZ = '-03:00';

  /* Verificações e validações de rotas de dados */
  app.useGlobalPipes(new ValidationPipe());

  /*Quem acessa a nossa aplicação */
  app.enableCors();

  /*Variavel de ambiente porta */
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
