/*
In a module file:
Create an object storing country info with emoji and fun fact
Write a function that accepts a country string and returns the info object
Export this function

In script.js :
Import the function from the module
Write a showDestination() function that:
Reads the selected country from the dropdown
Gets the travel data
Updates the result container with emoji + fact
Register the function to the window so it works on click
*/

// import the function from travelData.js
import { getTravelData } from './travelData.js';

// function that runs when user clicks the button
function showDestination() {
  // get selected country from the dropdown
  const select = document.getElementById("countrySelect");
  const country = select.value;

  // get info from the imported function
  const data = getTravelData(country);

  // update the div with the country info (emoji + fact)
  const infoDiv = document.getElementById("travelInfo");
  infoDiv.innerHTML = `${data.emoji} <strong>${data.fact}</strong>`;
}

// attach the function to window so HTML can call it
window.showDestination = showDestination;
