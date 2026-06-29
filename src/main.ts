import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //allows requests from frontend on different port
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
