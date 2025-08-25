// Vercel Serverless Function - Node 18
const send = (res, status, obj) => {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(status).json(obj);
  }
  res.statusCode = status;
  res.setHeader('Content-Type','application/json');
  res.end(JSON.stringify(obj));
};

module.exports = async (req, res) => {
  if (req.method !== 'POST') return send(res, 405, { ok:false, error:'Method not allowed' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch {} }
  const code = (body && body.code ? String(body.code) : '').trim().toLowerCase();
  if (!code) return send(res, 400, { ok:false, error:'No code provided' });

  const master = (process.env.MASTER_CODE || '').trim().toLowerCase();
  const list = (process.env.ACCESS_CODES || '').toLowerCase().split(',').map(s=>s.trim()).filter(Boolean);

  if (master && code === master) return send(res, 200, { ok:true, role:'owner' });
  if (list.includes(code)) return send(res, 200, { ok:true, role:'guest' });

  return send(res, 401, { ok:false, error:'Invalid code' });
};
