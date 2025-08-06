import fetch from "node-fetch";

export default async function handler(req, res) {
    try {
        const targetUrl = req.query.url;

        if (!targetUrl || !targetUrl.startsWith("http")) {
            return res.status(400).json({ error: "Invalid or missing URL parameter" });
        }

        const response = await fetch(targetUrl);
        const buffer = await response.arrayBuffer();

        // Add CORS headers
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Content-Type", response.headers.get("content-type") || "application/octet-stream");

        res.status(200).send(Buffer.from(buffer));
    } catch (err) {
        res.status(500).json({ error: "Proxy Error: " + err.message });
    }
}
