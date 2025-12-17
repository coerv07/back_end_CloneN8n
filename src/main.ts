import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove campos extras
      forbidNonWhitelisted: true, // retorna 400 se houver campos extras
      transform: true, // transforma JSON em DTO
    })
  );

  await app.listen(3000);
  console.log(`🚀 Application running on: http://localhost:3000`);
}
bootstrap();
