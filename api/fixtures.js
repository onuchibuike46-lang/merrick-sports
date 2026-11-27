
export default async function handler(req, res) {
  const apiKey = process.env.API_SPORTS_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "Football API key is not configured"
    });
  }

  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  try {
    const date = req.query.date ||
      new Date().toISOString().slice(0, 10);

    const response = await fetch(
      `https://v3.football.api-sports.io/fixtures?date=${date}&timezone=Africa/Lagos`,
      {
        headers: {
          "x-apisports-key": apiKey
        }
      }
    );

    const data = await response.json();

    return res.status(response.status).json(data);

  } catch (error) {
    return res.status(500).json({
      error: "Unable to retrieve football fixtures"
    });
  }
}

