// pages/api/search.js
export default async function handler(req, res) {
    const { query } = req.query;

    if (!query) {
        return res.status(400).json({ error: "Missing query parameter" });
    }

    try {
        const response = await fetch(
            `https://serpapi.com/search.json?q=${query}&tbm=isch&api_key=${process.env.SERPAPI_KEY}`
        );

        const data = await response.json();
        res.status(200).json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch data from SerpApi" });
    }
}
