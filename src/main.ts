import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.getHttpAdapter().getInstance().disable("etag");
  // 🔓 CORS configurado
  app.enableCors({
    origin: [
      ["http://192.168.1.79:3001"], // Frontend local (Next.js)
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  });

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
