let choice = prompt("Welcome to The Perimeter Calculator! \n1. Square Perimeter \n2. Rectangle Perimeter \n3. Circle Perimeter \n4. Parallelogram Perimeter");

if (choice == "1") {
    let side = prompt("Enter The Side Of The Square:");
    let result = prompt((side)*Number(side));
    alert("The Perimeter of The Square is " + result);
}

if (choice == "2") {
    let length = prompt("Enter The First Side Of The Rectangle:");
    let base = prompt("Enter The Second Side Of The Rectangle:");
    let result = prompt((length)+Number(base)+(base));
    alert("The Perimeter of The Rectangle is " + result);
}

if (choice == "3") {
    let radius = prompt("Enter The Radius Of The Circle:");
    let result = prompt(2*3.14*Number(radius));
    alert("The Perimeter of The Circle is " + result);
}

if (choice == "4") {
    let l = prompt("Enter The Length Of The Parallelogram:");
    let b = prompt("Enter The Base Of The Parallelogram:");
    alert("The Perimeter of The Parallelogram is " + result);
}