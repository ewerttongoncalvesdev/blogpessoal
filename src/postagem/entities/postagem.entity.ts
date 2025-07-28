/*Importação do TypeORM para criação do banco de dados */
import { IsNotEmpty, isNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

/* Criação da tabela postagem para o banco de dados */
@Entity({ name: "tb_postagens" })
export class Postagem {
    /*Chave primaria e auto incremento */
    @PrimaryGeneratedColumn()
    id: number;

    /*Conf. coluna titulo 100 caracteres e precisa ser preenchido */
    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    titulo: string;

    /*Conf. coluna titulo 1000 caracteres e precisa ser preenchido */
    @IsNotEmpty()
    @Column({length: 1000, nullable: false})
    texto: string;

    /*Conf. data automatico de acordo com o sistema */
    @UpdateDateColumn()
    data: Date;
}