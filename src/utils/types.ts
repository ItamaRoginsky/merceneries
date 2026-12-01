export type Roles = "attacker" | "defender" | "special";

export type GroupedItems<T> = {
  [groupName: string]: T[] | undefined;
};
export interface Mercenary {
    name: string;
    role: Roles;
    hp: number;
};

export interface NiceMercenary extends Mercenary {
    sayHello(): void;
};