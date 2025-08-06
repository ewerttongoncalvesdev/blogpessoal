/*Importação do TypeORM para criação do banco de dados */
import { IsNotEmpty, isNotEmpty } from "class-validator";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Tema } from "../../tema/entities/tema.entity";
import { Usuario } from "../../usuario/entities/usuario.entity";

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

    /*Cria a relação N:1 (Entre as tabelas postagem e tema) */
    @ManyToOne(() => Tema, (tema) => tema.postagem, {
        onDelete: "CASCADE"
    })
    
    @JoinColumn({ name: 'tema_id' })
    tema: Tema

    @ManyToOne(() => Usuario, (usuario) => usuario.postagem, {
        onDelete: "CASCADE"
    })

    @JoinColumn({ name: 'usuario_id' })
    usuario: Usuario
    
}