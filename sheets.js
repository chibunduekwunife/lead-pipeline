const { google } = require("googleapis")
const dotenv = require("dotenv")

dotenv.config()

const auth = new google.auth.GoogleAuth({
    keyFile: "credentials.json",
    scopes: ["https://www.googleapis.com/auth/spreadsheets"]
})

async function writeToSheet(leads) {
    const client = await auth.getClient()
    const sheets = google.sheets({
        version: "v4",
        auth: client
    })

    const rows = [
        ["name", "rating", "reviews", "address", "phone", "website", "summary"],
        ...leads.map((lead) => [
            lead.name, 
            lead.rating, 
            lead.reviews, 
            lead.address, 
            lead.phone, 
            lead.website, 
            lead.summary
        ])
    ]

    //write the rows to the google sheet
    await sheets.spreadsheets.values.append({
        spreadsheetId: process.env.GOOGLE_SHEET_ID,
        range: "Sheet1",
        valueInputOption: "RAW",
        requestBody: {
            values: rows
        }
    })
}

module.exports = writeToSheet