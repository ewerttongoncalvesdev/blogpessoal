import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { TemaService } from "../../tema/services/tema.service";
import { Postagem } from "../entities/postagem.entity";


/* Service: camada da área de negócio que se comunica com o banco de dados atraves da Repository */
/* Criação da Classe Service + Decoreto com regras de acesso a tabela Postagem do Banco de Dados*/
@Injectable()
export class PostagemService {

    constructor(
        @InjectRepository(Postagem)
        private postagemRepository: Repository<Postagem>,
        private temaService: TemaService
    ) { }

    /* Buscar todas as postagens (SELECT * FROM tb_postagem) */
    async findAll(): Promise<Postagem[]> {
        return await this.postagemRepository.find({
            relations:{
                tema: true,
                usuario: true
            }
        });
    }

    /* Busca por ID */
    async findById(id: number): Promise<Postagem> {

        const postagem = await this.postagemRepository.findOne({
            where: {
                id
            },
            relations:{
                tema: true,
                usuario: true
            }
        });

        if (!postagem)
            throw new HttpException('Postagem não encontrada!', HttpStatus.NOT_FOUND);

        return postagem;
    }

    /* Buscar por titulo */
    async findAllByTitulo(titulo: string): Promise<Postagem[]> {
        return await this.postagemRepository.find({
            where:{
                titulo: ILike(`%${titulo}%`)
            }
        })

    }

    /*Salvar no banco de dados, postagem*/
    async create (postagem: Postagem):Promise<Postagem> {

        await this.temaService.findById(postagem.tema.id)

        return await this.postagemRepository.save(postagem);
    }

    /* Atualizar */
    async update(postagem : Postagem) : Promise<Postagem>{
        
        await this.findById(postagem.id)

        await this.temaService.findById(postagem.tema.id)
        
        return await this.postagemRepository.save(postagem);
    }

    /* Deletar */
    async delete(id: number): Promise<DeleteResult>{
        await this.findById(id)
        return await this.postagemRepository.delete(id)
    }

}