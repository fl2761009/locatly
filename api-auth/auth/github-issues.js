import { GH_REPO, GH_TOKEN, JOIN_REQUEST_LABEL } from "../config.js";

const GH_API = "https://api.github.com";

function ghHeaders() {
	const h = {
		Accept: "application/vnd.github+json",
		"Content-Type": "application/json",
	};
	if (GH_TOKEN) h.Authorization = `Bearer ${GH_TOKEN}`;
	return h;
}

function extractNickname(issue) {
	const body = issue.body || "";
	const m = body.match(/nickname:\s*([a-z0-9_.-]{3,32})/i);
	if (m) return m[1];
	return (issue.title || "")
		.replace(/^Join request:\s*/i, "")
		.trim()
		.slice(0, 32);
}

export async function listJoinRequests() {
	const url = `${GH_API}/repos/${GH_REPO}/issues?labels=${encodeURIComponent(
		JOIN_REQUEST_LABEL,
	)}&state=open&per_page=100`;
	const res = await fetch(url, { headers: ghHeaders() });
	if (!res.ok) {
		const body = await res.text();
		throw Object.assign(
			new Error(`GH issues read failed: ${res.status} ${body}`),
			{ status: res.status === 403 || res.status === 404 ? 502 : res.status },
		);
	}
	const issues = await res.json();
	return issues
		.filter((i) => !i.pull_request) // issues API возвращает и PR — отсекаем
		.map((i) => ({
			id: i.number,
			nickname: extractNickname(i),
			title: i.title,
			url: i.html_url,
			author: i.user?.login || null,
			createdAt: i.created_at,
		}));
}

export async function closeIssue(issueNumber, comment) {
	if (!GH_TOKEN) {
		throw Object.assign(new Error("GH_TOKEN is required to close issues"), {
			status: 503,
		});
	}
	if (comment) {
		await fetch(`${GH_API}/repos/${GH_REPO}/issues/${issueNumber}/comments`, {
			method: "POST",
			headers: ghHeaders(),
			body: JSON.stringify({ body: comment }),
		});
	}
	const res = await fetch(`${GH_API}/repos/${GH_REPO}/issues/${issueNumber}`, {
		method: "PATCH",
		headers: ghHeaders(),
		body: JSON.stringify({ state: "closed" }),
	});
	if (!res.ok) {
		const body = await res.text();
		throw new Error(`GH issue close failed: ${res.status} ${body}`);
	}
	return res.json();
}
