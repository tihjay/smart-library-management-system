import { GenresService } from './genres.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
export declare class GenresController {
    private readonly genresService;
    constructor(genresService: GenresService);
    create(dto: CreateGenreDto): any;
    findAll(): any[];
    findOne(id: number): {
        id: number;
    };
    update(id: number, dto: UpdateGenreDto): any;
    remove(id: number): {
        id: number;
    };
}
