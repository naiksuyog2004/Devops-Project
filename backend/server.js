const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());

const PORT = 5000;

app.get("/weather/:city", async (req, res) => {
    const city = req.params.city;

    try {
        const response = await axios.get(
            `http://api.weatherapi.com/v1/forecast.json?key=${process.env.API_KEY}&q=${city}&days=7`
        );

        const data = response.data;
        const temp = data.current.temp_c;
        const humidity = data.current.humidity;
        const rainfall = data.current.precip_mm;

        let recommendation = "";

        if (temp >= 25 && temp <= 35 && humidity >= 60 || rainfall > 100) {
            recommendation = " Rice (Paddy) is highly suitable";
        } else if (temp >= 10 && temp <= 20 && humidity < 60) {
            recommendation = " Wheat is suitable";
        } else if (temp >= 18 && temp <= 27 && humidity >= 50) {
            recommendation = " Maize is suitable";
        } else if (temp >= 20 && temp <= 35 && humidity >= 60) {
            recommendation = " Sugarcane is suitable";
        } else if (temp >= 20 && temp <= 30 && rainfall >= 50 && rainfall <= 100) {
            recommendation = " Groundnut is suitable";
        } else if (temp >= 25 && temp <= 32 && humidity < 60) {
            recommendation = " Jowar (Sorghum) is suitable";
        } else if (temp >= 25 && temp <= 35 && humidity < 50) {
            recommendation = " Bajra is suitable";
        } else if (temp >= 15 && temp <= 25 && humidity >= 50) {
            recommendation = " Onion is suitable";
        } else if (temp >= 18 && temp <= 27 && humidity >= 50) {
            recommendation = " Tomato is suitable";
        } else if (temp >= 24 && temp <= 30 && humidity >= 50) {
            recommendation = " Mango cultivation is suitable";
        } else if (temp >= 21 && temp <= 30 && humidity >= 50 && rainfall >= 50) {
            recommendation = " Cotton is suitable";
        } else {
            recommendation = " Weather not ideal for major Maharashtra crops";
        }

        res.json({
            city: data.location.name,
            temp: data.current.temp_c,
            humidity: data.current.humidity,
            condition: data.current.condition.text,
            recommendation
        });

    } catch (error) {
        res.status(500).json({ error: "Error fetching weather data" });
    }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));