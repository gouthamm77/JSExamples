//let today=new Date();
//console.log("Today's date is: " + today.toDateString());
let students=["Alice", "Bob", "Charlie"];
students.push("David");
students.unshift("Eve");
//students.splice(2, 1, "Frank");
//console.log(students);

for (let stu in students) {
    console.log(students[stu]);
}

let flo=1;
do{
    console.log("hostel floor:",flo);
    flo++;
}while(flo<=5);
//console.log("Round 4.7:", Math.round(4.7));    // 5
//console.log("Round 4.3:", Math.round(4.3));    // 4
//console.log("Ceil 4.1:", Math.ceil(4.1));      // 5
//console.log("Floor 4.9:", Math.floor(4.9));    // 4
//console.log("Truncate 4.9:", Math.trunc(4.9)); // 4
//console.log("Absolute of -25:", Math.abs(-25)); // 25
//console.log("2^3:", Math.pow(2, 3));           // 8
//console.log("Square root of 49:", Math.sqrt(49)); // 7
let studentMap=new Map();
studentMap.set("101",{name:"goutham", age:20, course:"CSE"});
studentMap.set("102",{name:"gout", age:20, course:"CSE"});
studentMap.set("103",{name:"goutha", age:20, course:"CSE"});
console.log("Student 101:",studentMap.get("101",name));
