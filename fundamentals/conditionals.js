// grade => 90 above A grade,70 above B grade otherwise C grade

const marks = 89;

if (marks >= 90) {
    console.log("A - grade")
}

else if (marks >= 70 && marks <= 50) {
    console.log("B - grade")
}

else {
    console.log("C - grade")
}


let day = "Tuesday"

day = day.toLowerCase()

// using switch case

switch (day) {
    case "monday":
        console.log("This is Monday !");
        break;

    case "tuesday":
        console.log("This is Tuesday !");
        break;

    case "wednesday":
        console.log("This is wednesday !");
        break;

    case "thursday":
        console.log("This is Thursday !");
        break;

    case "friday":
        console.log("this is Friday !");
        break;

    case "saturday":
        console.log("This is Saturday !");
        break;

    case "sunday":
        console.log("This is Sunday , Enjoy Holiday !");
        break;

    default:
        console.log("Default case ...");

}

