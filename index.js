const writeToSheet = require("./sheets")
const scrapeLeads = require("./scraper")
const summarizeLead = require("./summarizer")

async function main(city, businessType) {
    const leads = await scrapeLeads(city, businessType)

    for (const lead of leads) {
        console.log(`Summarizing ${lead.name}`)
        lead.summary = await summarizeLead(lead)
    }

    await writeToSheet(leads)
    console.log("sheet updated successfully")
}

main("Toronto", "Landscaping")