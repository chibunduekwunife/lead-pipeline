const Anthropic = require("@anthropic-ai/sdk")
const dotenv = require("dotenv");

dotenv.config();

const client = new Anthropic()

async function summarizeLead(lead) {
    const response = await client.messages.create({
        model: "claude-sonnet-4-6",
        max_tokens: 300,
        messages: [{
            role: "user",
            content: `You are a sales assistant. 
            Given the following business lead, 
            write a 2-3 sentence summary of who they are 
            and assess whether they'd be a good outreach prospect. 
            Be concise and direct.

            Name: ${lead.name}
            Rating: ${lead.rating} stars (${lead.reviews} reviews)
            Address: ${lead.address}
            Phone: ${lead.phone}
            Website: ${lead.website}`
        }]
    })

    return response.content[0].text
}

module.exports = summarizeLead