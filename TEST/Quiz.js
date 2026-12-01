const months = [
    "January",
    "February",
    "March", 
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

    function getMonthName(number){
    if (Number.isInteger(number) && number>=1 && number <=12) {
        return months[number-1];
    }
    else {
        return "Invalid Month";
    }
    }
module.exports = getMonthName;

