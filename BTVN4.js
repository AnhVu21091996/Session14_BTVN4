let original = {
    name: "Bob",    
    age: 30,
};

let copy = {
    name: "Bob",    
    age: 30,
};

copy["name"] = "Charlie";

console.log(original);
console.log(copy);