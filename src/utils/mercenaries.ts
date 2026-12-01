import mercenariesList from '../data/mercenaries.json' with { type: 'json' };
import type { Mercenary, NiceMercenary, Roles, GroupedItems} from './types.js';

export const sayHello = <T extends { name: string }>(object: T): void => { console.log(`Hi! My name is ${object.name}, nice to meet you`); };
export const getMercenaries = (): Mercenary[] => mercenariesList as Mercenary[];
export const groupBy = <T, K extends keyof T> (items: T[], key: K = Object.keys(items[0] ?? {})[0] as K) => items.reduce<GroupedItems<T>>((groups, currentItem) => { (groups[String(currentItem[key])] ??= []).push({ ...currentItem }); return groups; }, {});
export const getByRoles = (mercenaries: Mercenary[], roles: Roles[]): Mercenary[] => mercenaries.filter(currentMercenary => roles.includes(currentMercenary.role));
export const makeMercenariesNiceA = (mercenaries: Mercenary[]): NiceMercenary[] => mercenaries.map((currentMercenary) => ({ ...currentMercenary, sayHello: () => sayHello(currentMercenary) }));
export const makeMercenariesNiceB = (mercenaries: Mercenary[]): NiceMercenary[] => mercenaries.map((currentMercenary) => Object.assign({}, currentMercenary, { sayHello: () => sayHello(currentMercenary) }));
export const makeMercenariesNiceC = (mercenaries: Mercenary[]): NiceMercenary[] => mercenaries.reduce((accumulator: NiceMercenary[], mercenary) => accumulator.concat({ ...mercenary, sayHello: () => sayHello(mercenary) }), []);