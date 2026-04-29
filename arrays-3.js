
// Task 1: Create user profile
let userProfile = [
    'Mark Rover',
    46,
    true,
    {City : "Sunnyvale"},
    ["Science", "YouTube", "Sales"]
];

// Task 2: Access and Log Profile Details. Use console.log()
console.log(userProfile[0]);
console.log(userProfile[4][1]);
//Option 2 use one console log statement
// console.log(userProfile[0], userProfile[4][1]);




// Task 3: Modify the Profile. Make the following updates:
userProfile[1] = 47;
userProfile[4][3] = "Wildlife observation"
//  option 2 . fill() and .push() method
// userProfile = userProfile.fill(47, 1, 2);
// userProfile[4].push("Wildlife Observation");


// Task 4: Display the Updated Profile. 
console.log(userProfile);