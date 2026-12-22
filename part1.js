// console.log(a); //undefined
// var a=10

// {
//     var a=20
//     console.log(a);
// }

// console.log(a); //20 in the var in te same memory location the value is change as var is no the block scoped 



// console.log(a);  // TDZ let is blocked scoped and till it is not assigned the value it is blocked so it give the error not undefined
// let a=10

// {
//     let a=20
//     console.log(a);
// }

// console.log(a);


// const a=10

// {
//     console.log(a);
// }


// const a={name:"Tejas"}
// a.name="Limbad"
// console.log(a.name); //in the const the value inside the object key is changed

// const a=[2,3,4,5,6]

// a[2]=25

// console.log(a); //in const the value of the array is also changed 



// const a=10
// const b="10"

// console.log(typeof b);
// console.log(typeof a);

// if(a == b){
//     return console.log(true)
// }else{                           // in this == means it just check the   number no the type so it returend true even if the type is different
//     return console.log(false)
// }


// if(a === b){
//     return console.log(true)    // === is strict more thna == as === check type also and then the same or not  == is lossen in type
// }else{
//     return console.log(false)
// }




// a()   //called before it is written then also it is running and working as in the GEC the full function is thee in the variable place so it runs 
// function a(){
//     console.log("Hello Tejas");
// }

// a()  //this will not work as arrow function is not same as the normal functions
// const a=()=>{
//     console.log("Hello Tejas");
// }

// a()

// function a(name){   // in this i have used the parameter
//     console.log(`name ${name}`);
// }
// a("Tejas") //this is the argument


// function a(...name){   /three dots is the spread operatore means take all the arguments
// console.log(...name);
// }

// a("Tejas","Lucky","Jainam","Jayraj")


// const a=[2,3,4,5,6,7]
                                        // spread operartor is used to take the value out from the arrau ad create new array as in the spread operator also we can use the methods of hte array
// console.log(...a);  

// function a(...num){
//     console.log(...num);
// }

// a(2,3,4,5,6)


// const a={
//     name:"Tejas",
//     age:21,
//     education:{
//         school:"commerce",
//         degree:"BSCIT"
//     }
// }
                            // this is the shallow copy in which bot the object are pointing at the same memory location and one changed anotehr change that is the shallow copy
// const b={...a}

// console.log(b.education.school="sabari");
// console.log(a.education.school,b.education.school);




// const a={
//     name:"Tejas",
//     age:21,
//     education:{
//         school:"commerce",
//         degree:"BSCIT"
//     }
// }                              // this is the deep copy in ths bot the object memery location  are indipendent

// const b=structuredClone(a)

// b.name="Limbad"

// console.log(a.name,b.name);



// const a={
//     name:"Tejas",
//     address:{
//      area:"Diwalipura"
//     }
// }                            // optional chaning is ? value cnan be there or null or undefined
// console.log(a.address?.area);

// const b={
//     name:"Tejas",
//     // address:{
//     //  area:""
//     // }
// }
// console.log(b.address?.area);


// console.log(false || 21);  // || checks is hte value is true or fale and then run the programm 
// console.log("" ?? 21);   // ??  checks the null and undefined and implement 


// ?? means this or implement this like this it is same as or vut in or we check the condition and then move forward but here if hte left side is ok correct impleent the right side 

// const a="Tejas limbad is the best backend developer"

// console.log(a.split("Tejas"))   // in split we write the excet text we want to split and if the word is not correct split does not correct and split returns the array
// console.log(a.slice(0,18));     // slice return the string and we have to pass two argumenbt starting index and tillk the index we want to slice



// const a="            Tejas Limbad              "
// console.log(a);   // this shows the excet which we have written in the log
// console.log(a.trim());  // we can see the difference in the output trim removes the unnecssary space from the string


 
// const a="Munna Limbad"

// console.log(a.replace("Munna","Tejas"))


// const a=[1,2,3,4,5,6,7,8,9]

// a.map((i)=>{
//     console.log(i *2);   
    
// })


// a.filter((i)=>{
//     console.log(i < 5);  // this returns the true and false value not the real value
    
// })


// const res=a.filter((i)=>{
// return i < 5                 // this returns the values this way we can get  the value and it returns the value in the array
// })

// console.log(res);


// const res=a.some((i)=>{
//      return i === 5        // some checcks that the condition or the value is there in th array and return the boolean value true o false
// })

// console.log(res);


// const res=a.find((i)=>{
//     return i === 5        //find the first element matching hte condition
    
// })

// console.log(res);


// const res=a.every((i)=>{
//     return i < 5
// })                     //every see that full array satisfy the condition and return the booloean value
// console.log(res);


// const b=[9,4,3,6,5,2,1,3,4,2]
// const res=b.sort()
// console.log(res);      //sort do that adjust the array in the small to large numbers


// const res=a.includes(10);
// console.log(res);   // include see that the array contaimns the specific value or not that is seen and return the true or false like that

// const res=a.reduce((x,y)=>{
//  return x+ y          //in the reduce it accept the three parameter first is accumelator store the result and second is current it is processing element and 0 is the starting index 
// },0)

// console.log(res);




// const [a,b]=[10,20,30]

// console.log(a,b);

// const [a,b,...c]=[1,2,3,4,5,6,7,8,9,0]

// console.log(a,b,c);


// const[x, , z]=[1,2,3]
// console.log(x,z);      // this give 1,3 as 2 is given to the comma(,)


// const {name,age}={name:"Tejas",age:21}

// console.log(name,age);

// const user={
//     name:"Tejas"
// }                           // *** got how it worked butnot sure still in                                    doubt in this 

// const {name:username}=user

// console.log(username);


// const [p=5,q=10]=[1]     // this alos got it how value got but no sure of hte concept
// console.log(p,q);


// const recivefields=(fields)=>{
//     console.log(fields);
// }

// recivefields({name:"Tejas",age:21})


// const a={
//     name:"Tejas",
//     age:21
// }

// for(const i of Object.keys(a)){
//     console.log(a[i]);
// }


// const a=[0,12,0,1,2]

// let i=0;
// while(i < a.length){
// if(a[i] === 0){
//     console.log(a.splice(i,1));
//     i++
// }

// }



// methods like concate and join inwhich the join is used in the array to join two array strings and concate is used to join the two sepreat strings