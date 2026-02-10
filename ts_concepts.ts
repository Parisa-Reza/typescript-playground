// Core Difference JS and TS
// JavaScript                       | TypeScript
// Dynamically typed	            | Statically typed
// No compile-time type checking	| Compile-time type checking
// Runs directly in browser/node	| Must be compiled to JS


// Extra Features in TypeScript
// TypeScript adds: Interfaces , Types , Enums , Generics , Access modifiers (public/private)


//what is the diffrence  ?? vs ||

// || Logical OR , Returns the right side if the left side is falsy.
// Falsy values in JS: false, 0 , "" , null , undefined , NaN


// console.log(0 || 10)        // 10
// console.log("" || "hello")  // "hello"
// console.log(false || true)  // true
// Why? Because left side is falsy.


// whrer ?? (Nullish Coalescing) Returns the right side only if the left side is: null ,undefined ..Nothing else.

// console.log(0 ?? 10)        // 0
// console.log("" ?? "hello")  // ""
// console.log(false ?? true)  // false

// Because: 0 , "" , false are  NOT null/undefined


// let count = 0
// console.log(count || 5)  // 5  
// console.log(count ?? 5)  // 0  
// If 0 is a valid value, || will incorrectly override it. ?? will not.

// Interface VS Types
// interface can merge. type CANNOT do this.


interface Persona {
  name: string
}

interface Persona {
  age: number
}

// TypeScript merges them automatically. Final result becomes:

 interface Persona  { name: string; age: number }


// unknown VS any
// any
// let a: any = 10
// let b: string = a   // ✅ allowed (Type checking not enforced)
// Dangerous.

// unknown
// let a: unknown = 10
// let b: string = a   // ❌ Error (Type checking enforced)
// Safer.

// GERNERIC - A reusable type-safe template where the type is provided later.

interface Box <T> {
 content : T
}
const numberBox : Box<number> = {
    content : 10
}

const stringBox : Box<string> ={
    content : "hellooooo"
}

// real application
interface PromiseAPI <T>{
    respone : number,
    data : T
}
const promiseApi : PromiseAPI <{animal : string}> ={
    respone :200,
    data : {animal : "cat"}
}

//////
function WrapInArray<T> (item : T) : T {
return item
}

WrapInArray(10);
WrapInArray("hell0");
WrapInArray({ name: "Parisa", age: 89 });

function pair<A,B> (a:A,b:B): [A,B] {
 return [a,b]
}

// function _name<generic> (parameter : generic) : return generic[] {code......}


let a: number = 23;
let b: string = "parisa";
let isPallindrome : boolean = true;
const arr : number[] = [1,2,3,4] ;
const str : string[] = ["hello", "world"]
// OR
const str1 : Array<string> = ["hello", "world"]

// interface Person  {
//     name : string,
//     age : number,
//     profession : string,
//  address :
// {
//     city : string,
//     postCode : number
// }
// }

type Address ={
   city: string;
   postCode: number | string; 
   streetLine? : number | string;  // (?) makes it optional 
}

type Person = {
  name: string;
  age: number;
  profession: string;
  address: Address
};

const person: Person = {
  name: "Parisa Reza",
  age: 55,
  profession: "student",
  address: {
    city: "Dhaka",
    postCode: "1216",
    // postCode: 1216 (as | has been used )
  },
};

// function declare
function add(a:number,b:number) : number{
    return a+b;
}
const sub = (a: number , b:number) : number => a-b;


// data fetching 

const url = "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json";

type Product ={
    name : string,
    price : number,
    image : string,
    type : string
  }


const getProducts = async () : Promise<Product[]>=>{ // returns a promise 
    const response= await fetch(url);
    const products : Product[] = await response.json();
    return products;
}


/////////

type Rectangle ={
    width : number,
    height : number
}

const getArea =({width, height}: Rectangle): number=>{
return width*height;
}

// OR we can declare types on go
const getArea2 =(param : {width: number, height: number}): number=>{
return param.width*param.height;
}

const getArea3 =(param : {width: unknown, height: number}): number=>{
    // @ts-ignore
return param.width*param.height; // ts-ignore ignores the error
}


// inheritance 

interface User {
  name: string;
  email: string;
  password: string;
};

interface Admin extends User {

    role : "admin",
    permission : string [];
}

interface Customer extends User {

    role : "customer",
    purchaseHistory : string [];
}

const admin: Admin = {
  name: "parisa",
  email: "reza@gmail.com",
  password: "abc123",
  role: "admin",
  permission: ["view customers", "manage reports"],
};

const customer: Customer= {
  name: "paris",
  email: "rez@gmail.com",
  password: "ab123",
  role: "customer",
  purchaseHistory : ["product1", "product2"],
};


// inheritance in types
type User1 ={
  name: string,
  email: string,
  password: string,
};

type Admin1 = User1 & {

    role : "admin",
    permission : string [];
}


// conditional typing

type Persmission = "view customers" | "manage reports" | "delete customers";

type conditionalTyping =
  | { name: string; email: string; password: string }
  | { role: "admin"; permission: Persmission[] }
  | { role: "customer"; purchaseHistory: string[] };

const admin1: conditionalTyping = {
  name: "parisa",
  email: "reza@gmail.com",
  password: "abc123",
  role: "admin",
  permission: ["view customers", "manage reports"],
};



// infer type


const urll= "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json";

type ProducT ={
    name : string,
    price : number,
    image : string,
    type : string
  }

// suppose we dont know what the getProducTs return (list of products while a promise)

const getProducTs = async () => {
  // returns a promise
  const response = await fetch(urll);
  const products: ProducT = await response.json();
  return products;
};

type getProducTsReturnType = Awaited<ReturnType<typeof getProducTs>>; // with awaited getProducTs returns list of products, but without awaited getProducTs returns a promise
const x: getProducTsReturnType = {
  name: "abc",
  price: 23,
  image: "pqr",
  type: "stu"
};



type Userr ={
    id : string,
    name : string,
    email : string,
    password : string ,
    role : 'admin'|'customer'
}

// type userCredential = Pick<Userr ,'email'|'password'> 
type userCredential = Omit<Userr ,'id'|'name' | 'role'>
const userr : userCredential={
    email : "abc",
    password: "123"
}


// type Userr1 = Partial<Userr> // makes everything in Userr optional

// const userr34 : Userr1={
//     id: "123",
//     role: "admin"
// }


// what if we want everything partial but id mandatory??

type User99 = Partial< Omit<Userr,'id'>> & Pick<Userr,'id'> 
// make every thing partial except id and then pick id

const userr34 : User99 ={
    email: "abc",
    id:"12345678"
}
// without id this will give error


// record usecase

type Role = 'admin' | 'customer'
// type User234 ={
//     id : string,
//     name : string,
//     email : string,
//     password : string ,
//     role : Role
// }

type User3234 = Record<string, string|number| Role>

//  ConstructorParameters
type ErrorParam = ConstructorParameters<ErrorConstructor>
const errorParam : ErrorParam=['test']



// merging using Record

type Cartoon = 'oggy'| 'doraemon' | 'hattori'

type Info ={
    showName : string,
    opponent : string
}

type merged = Record<Cartoon,Info> // Record< key, type >
// which means
// type merged = {
    //     oggy: Info;
    //     doraemon: Info;
    //     hattori: Info;
    // }
    
    const cartoonInfo: merged = {
        oggy: {
            showName: "oggy and the cockroaches",
            opponent: "cockroaches",
        },
        doraemon: {
            showName: "doraemon",
            opponent: "rat",
        },
        hattori: {
            showName: "ninja hattori",
            opponent: "frog",
        },
    };
    
    
    
    
    // checking if shape rectangle or not
    
    type Shape = {
      name :  'circle' | 'rectangle' | 'square'};

    type Circle = Shape & {
        radius : number;
    }
      type Rectanglee = Shape & {
         width : number;
        heigth: number;
    }
      type Square = Shape & {
        width : number;
    }

    const c ={
        name : 'rectangle',
        width : 6,
        height : 9
    }
    // how will we know that c is rectangle ??

    // let's create a function

    const isRectangle = (shape : Circle | Rectanglee |Square ) : boolean=>{
   
        if (shape.name ==="rectangle" && 
            ('width' in shape && typeof shape.width=== 'number') && 
            ('height' in shape  && typeof shape.height=== 'number')){
            return true
        }
        else return false
    }
// @ts-ignore
console.log (isRectangle(c));
// [LOG]: true



    // for more visit https://www.typescriptlang.org/docs/handbook/utility-types.html