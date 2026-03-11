const obj1 = {
    name: "John",
    age: 30,
    city: "New York"
}

const obj2 = {
    name: "Jane",
    age: 25,
    city: "Los Angeles"
}

const obj3 = {
    name: "Jim",
    age: 35,
    city: "Chicago"
}
console.log(`obj1 ${JSON.stringify(obj1)}`);
console.log(`obj2 ${JSON.stringify(obj2)}`);
console.log(`obj3 ${JSON.stringify(obj3)}`);

const finalObj = {
    ...obj1,
    ...obj2,
    ...obj3
}

// now merge all objects into a single object without overriding the duplicate keys
const finalObj2 = Object.assign({}, obj1, obj2, obj3);

const finalObj3 = [obj1, obj2, obj3];

//convert the finalObj3 to a single object
const finalObj4 = finalObj3.map((obj, i) => {
    return { 
        [i+1]: obj
    }
} );

console.log(`finalObj ${JSON.stringify(finalObj)}`);
console.log(`finalObj2 ${JSON.stringify(finalObj2)}`);
console.log(`finalObj3 ${JSON.stringify(finalObj3)}`);
console.log(`finalObj4 ${JSON.stringify(finalObj4)}`);