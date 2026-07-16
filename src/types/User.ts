import type { HobbyItem } from "./HobbyItem";

export type UserType = {

    name: string;
    age: number;
    major: string;
    isGraduated: boolean;
    image: string;
    hobbyies: HobbyItem[];

}