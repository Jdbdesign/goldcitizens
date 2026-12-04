import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";
import { integer, required } from "./config";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("api/v1");
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
  app.enableShutdownHooks();
  // Browser calls go through Next.js; direct cross-origin browser access stays disabled.
  await app.listen(integer("BACKEND_PORT", 1, 65535), required("BACKEND_HOST"));
}
bootstrap().catch(() => { console.error("Backend failed to start. Check configuration and service logs."); process.exitCode = 1; });
