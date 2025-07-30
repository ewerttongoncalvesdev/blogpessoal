import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, Repository } from "typeorm";
import { Tema } from "../entities/tema.entity";

@Injectable()
export class TemaService {
    constructor(
        @InjectRepository(Tema)
        private TemaRepository: Repository<Tema>
    ) { }

    /* Busca por todos os temas */
    async findAll(): Promise<Tema[]> {
        return await this.TemaRepository.find({
            relations: {
                postagem: true
            }
        });
    }

    /* Busca por id do tema */
    async findById(id: number): Promise<Tema> {
        let tema = await this.TemaRepository.findOne({
            where: {
                id
            },
            relations: {
                postagem: true
            }
        });

        if (!tema)
            throw new HttpException('Tema não encontrado!', HttpStatus.NOT_FOUND);
        return tema;
    }

    /* Busca por descrição */
    async findAllByDescricao(descricao: string): Promise<Tema[]>{
        return await this.TemaRepository.find({
            where: {
                descricao: ILike(`%${descricao}%`)
            },
            relations: {
                postagem: true
            }
        });
    }

    /* Criar tema */
    async create(tema: Tema): Promise<Tema>{
        return await this.TemaRepository.save(tema);
    }

    /*Atualiza tema */
    async update (tema: Tema): Promise<Tema>{
        await this.findById(tema.id);
        return await this.TemaRepository.save(tema);
    }

    async delete (id: number): Promise<DeleteResult>{
        await this.findById(id);
        return await this.TemaRepository.delete(id);
    }

}