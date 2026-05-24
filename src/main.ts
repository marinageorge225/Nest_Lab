import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Users API')
    .setDescription('Users API documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('/api-docs', app, () =>
    SwaggerModule.createDocument(app, config),
  );

  app.useGlobalPipes(new ValidationPipe());

  await app.listen(process.env.PORT!);
}

bootstrap();
