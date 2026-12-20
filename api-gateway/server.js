import axios from "axios";
import cors from "cors";
import express from "express";

const app = express();
const PORT = 4000;

const AUTH_SERVICE = "http://localhost:4001";
const MAIN_SERVICE = "http://localhost:4002";
const GEO_SERVICE = "http://localhost:4003";

app.use(cors());
app.use(express.json());

// Прокси для auth-эндпоинтов
app.use("/api/auth", async (req, res) => {
	try {
		const target = `${AUTH_SERVICE}${req.originalUrl}`;
		const response = await axios({
			method: req.method,
			url: target,
			headers: {
				"Content-Type": "application/json",
				...(req.headers.authorization && {
					authorization: req.headers.authorization,
				}),
			},
			data: req.body,
		});
		res.status(response.status).json(response.data);
	} catch (err) {
		const status = err.response?.status || 500;
		const data = err.response?.data || { error: "Auth service error" };
		res.status(status).json(data);
	}
});

// Прокси для main-эндпоинтов
app.use("/api/products", async (req, res) => {
	try {
		const target = `${MAIN_SERVICE}${req.originalUrl}`;
		const response = await axios({
			method: req.method,
			url: target,
			headers: { "Content-Type": "application/json" },
		});
		res.status(response.status).json(response.data);
	} catch (err) {
		const status = err.response?.status || 500;
		const data = err.response?.data || { error: "Main service error" };
		res.status(status).json(data);
	}
});

// Прокси для geo-эндпоинтов
app.use("/api/geo", async (req, res) => {
	try {
		const target = `${GEO_SERVICE}${req.originalUrl}`;
		const response = await axios({
			method: req.method,
			url: target,
			headers: {
				"Content-Type": "application/json",
				...(req.headers.authorization && {
					authorization: req.headers.authorization,
				}),
				...(req.headers["x-username"] && {
					"x-username": req.headers["x-username"],
				}),
				...(req.headers["x-display-name"] && {
					"x-display-name": req.headers["x-display-name"],
				}),
			},
			data: req.body,
		});
		res.status(response.status).json(response.data);
	} catch (err) {
		const status = err.response?.status || 500;
		const data = err.response?.data || { error: "Geo service error" };
		res.status(status).json(data);
	}
});

// Health check
app.get("/health", (_req, res) =>
	res.json({ service: "api-gateway", status: "ok" }),
);

app.listen(PORT, () => {
	console.log(`[api-gateway] running on http://localhost:${PORT}`);
});
