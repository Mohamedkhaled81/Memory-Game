
//? < 1 >
/* interface IUser {
    name: string;
    age: number;
}

type partialUser = Partial<IUser>

const user: partialUser = {
    name: "Mohamed Khaled"
}
 */
//? < 2 >
/* interface IProfile {
    username?:string;
    email?:string;
}

type requiredProfile = Required<IProfile>;

const user: requiredProfile = {
    username: "Mohamed81",
    email: "mk@gm.com"
} */

//? < 3 >
type RGB = 'RED' | 'GREEN' | 'BLUE';
const colorObj: Record<RGB, string> = {
    RED: '#FF0000',
    GREEN: '#00FF00',
    BLUE: '#0000FF'
}

console.log(colorObj["RED"]);

//? < 4 >
/* interface IPerson {
    name: string;
    age: number;
    email: string;
}

type previewPerson = Pick<IPerson, 'name' | 'email'>;

const person: previewPerson = {
    name: "mohamed khaled",
    email: "mk@gm.com"
}

console.log(person) */
//? < 5 >
/* interface IPerson {
    name: string;
    email: string;
    age: number;
}

type personWithoutAge = Omit<IPerson, 'age'>;

const person: personWithoutAge = {
    name: "mk",
    email: "kmk@gm.com"
}
 */
//? 6
/* type colors = "red" | "green" | "blue" | "yellow";
type colExceptYel = Exclude<colors, 'yellow'>;

const color: colExceptYel = 'green'; */

//? 7
/* type colors = "red" | "green" | "blue" | "yellow";
type colRedBlue = Extract<colors, 'red' | 'blue'>;

const color: colRedBlue = 'red'; */

//? 8
/* type MaybeString = string | null | undefined;
type onlyString = NonNullable<MaybeString>;

const stringVal: onlyString = "str";

 */