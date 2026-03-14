import { IsString } from "class-validator";

export class QuestionIaDto {
    @IsString()
    texto: string;
}