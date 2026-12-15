import { sendSiteNotificationToTelegram, type SiteNotifyPayload } from './_telegram.js';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  let payload: Partial<SiteNotifyPayload> = {};

  try {
    if (typeof req.body === 'string') {
      payload = JSON.parse(req.body || '{}');
    } else if (Buffer.isBuffer(req.body)) {
      payload = JSON.parse(req.body.toString('utf-8') || '{}');
    } else if (req.body && typeof req.body === 'object') {
      payload = req.body;
    }
  } catch {
    return res.status(400).json({ error: 'Invalid JSON request body.' });
  }

  const result = await sendSiteNotificationToTelegram(payload, process.env);
  return res.status(result.status).json(result.body);
}
