// create an object that stores emoji + fun fact for each country
const countries = {
  japan: {
    emoji: "🗾",
    fact: "Japan is famous for ANIME!! and sushi!"
  },
  italy: {
    emoji: "🍕",
    fact: "Italy is known for pasta! YUMMY!"
  },
  brazil: {
    emoji: "🌴",
    fact: "Brazil has Ronaldo!"
  }
};

// this function accepts a country name and returns its info
export function getTravelData(country) {
  // if the country exists in the object, return its data
  // otherwise, return a default message
  return countries[country] || { emoji: "❓", fact: "No info available." };
}
