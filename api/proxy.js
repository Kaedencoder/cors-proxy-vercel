import fetch from "node-fetch";

export default async function handler(req, res) {
    try {
        const targetUrl = req.query.url;

        if (!targetUrl || !targetUrl.startsWith("http")) {
            res.status(400).send("Invalid or missing URL parameter");
            return;
        }

        const response = await fetch(targetUrl);

        // Set headers for proper image streaming
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Content-Type", response.headers.get("content-type") || "image/png");
        res.setHeader("Cache-Control", "no-store");

        // Stream the image data directly
        response.body.pipe(res);

    } catch (err) {
        console.error("Proxy Error:", err);
        res.status(500).send("Proxy Error: " + err.message);
    }
}
