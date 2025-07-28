import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostagemModule } from './postagem/postagem.module';
import { Postagem } from './postagem/entities/postagem.entity';

@Module({
  /*Importando o banco de dados MySQL */
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '060412',
      database: 'db_blogpessoal',
      entities: [Postagem],
      synchronize: true,
      logging: true
    }),

    PostagemModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
