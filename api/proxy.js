// Vercel serverless function — proxies browser requests to Apps Script web app
// Env vars needed: APPS_SCRIPT_URL, APP_PASSWORD

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-App-Password');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('Pragma', 'no-cache');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const SCRIPT_URL = (process.env.APPS_SCRIPT_URL || '').replace(/^﻿/, '');
  const PASSWORD   = process.env.APP_PASSWORD;

  if (!SCRIPT_URL) return res.status(500).json({ error: 'APPS_SCRIPT_URL not configured' });
  if (req.headers['x-app-password'] !== PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    let resp;
    if (req.method === 'GET') {
      const action = req.query.action || '';
      resp = await fetch(`${SCRIPT_URL}?action=${encodeURIComponent(action)}&t=${Date.now()}`, {
        redirect: 'follow',
        headers: { 'Accept': 'application/json', 'Cache-Control': 'no-cache' },
      });
    } else {
      resp = await fetch(SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(req.body),
        redirect: 'follow',
      });
    }
    const text = await resp.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { raw: text }; }
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
