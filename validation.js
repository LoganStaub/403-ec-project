// Server-side validation for country form data
const MAX_INTEGER = 2147483647; // largest value a PostgreSQL INTEGER can hold

// Checks the submitted form fields against the country table rules.
// Returns { errors, data }: errors is a list of messages (empty when valid),
// data holds the cleaned values ready to save.
function validateCountry(body) {
  const errors = [];

  const country_name = String(body.country_name || "").trim();
  const popular_site = String(body.popular_site || "").trim();
  const capital = String(body.capital || "").trim();
  const populationText = String(body.population || "").trim();
  const visitedText = String(body.visited || "").trim().toUpperCase();

  if (country_name.length === 0 || country_name.length > 30) {
    errors.push("Country name is required and must be 30 characters or fewer.");
  }
  if (popular_site.length === 0 || popular_site.length > 50) {
    errors.push("Popular site is required and must be 50 characters or fewer.");
  }
  if (capital.length === 0 || capital.length > 30) {
    errors.push("Capital is required and must be 30 characters or fewer.");
  }

  // whole number, 0 or greater
  const population = Number(populationText);
  if (!/^\d+$/.test(populationText) || population > MAX_INTEGER) {
    errors.push("Population must be a whole number greater than or equal to 0.");
  }

  // visited may be left blank (saved as null); otherwise it must be Y or N
  let visited = null;
  if (visitedText !== "") {
    if (visitedText === "Y" || visitedText === "N") {
      visited = visitedText;
    } else {
      errors.push("Visited must be Y, N, or left blank.");
    }
  }

  return {
    errors,
    data: { country_name, popular_site, capital, population, visited }
  };
}

// country_id in the URL must be a positive whole number
function isValidId(id) {
  return /^\d+$/.test(String(id)) && Number(id) >= 1 && Number(id) <= MAX_INTEGER;
}

module.exports = { validateCountry, isValidId };
