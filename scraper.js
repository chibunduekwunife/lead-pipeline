const axios = require("axios");
const dotenv = require("dotenv");

dotenv.config();

async function scrapeLeads(city, businessType) {
    const query = `${businessType} in ${city}`;

    const response = await axios.get("https://serpapi.com/search", {
        params: {
            engine: "google_maps",
            q: query,
            api_key: process.env.SERPAPI_KEY
        }
    });

    const results = response.data.local_results;

    if (!results) {
        console.log("No results found.")
        return []
    };

    const leads = results.map((place) => ({
        name: place.title || "N/A",
        rating: place.rating || "N/A",
        reviews: place.reviews || "N/A",
        address: place.address || "N/A",
        phone: place.phone || "N/A", 
        website: place.website || "N/A",
    }));

    return leads;
}

module.exports = scrapeLeads