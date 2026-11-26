// Set the target date
let targetDate = new Date("November 30, 2026 09:00:00").getTime();

// Run countdown every 10 milliseconds
setInterval(function() {

    // Get current time
    let now = new Date().getTime();

    // Calculate remaining time
    let distance = targetDate - now;

    // Calculate days, hours, minutes, seconds and milliseconds
    let days = Math.floor(distance / (1000 * 60 * 60 * 24));

    let hours = Math.floor((distance / (1000 * 60 * 60)) % 24);

    let minutes = Math.floor((distance / (1000 * 60)) % 60);

    let seconds = Math.floor((distance / 1000) % 60);


    // Show countdown on website
    document.getElementById("days").innerHTML = days;

    document.getElementById("hours").innerHTML = hours;

    document.getElementById("minutes").innerHTML = minutes;

    document.getElementById("seconds").innerHTML = seconds;


}, 10);