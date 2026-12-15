export interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
}

export interface ContactHandlerResult {
  status: number;
  body: Record<string, unknown>;
}

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export async function sendContactToTelegram(
  payload: ContactPayload,
  env: Record<string, string | undefined>
): Promise<ContactHandlerResult> {
  // Silently ignore automated spam bots that fill the hidden honeypot field
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return { status: 200, body: { ok: true } };
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const rawSubject = typeof payload.subject === 'string' ? payload.subject.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (!name || !email || !message) {
    return {
      status: 400,
      body: { error: 'Please fill in your name, email, and message.' },
    };
  }

  if (!isValidEmail(email)) {
    return {
      status: 400,
      body: { error: 'Please enter a valid email address.' },
    };
  }

  if (name.length > 120 || email.length > 180 || rawSubject.length > 200) {
    return {
      status: 400,
      body: { error: 'One or more fields exceed the allowed character limit.' },
    };
  }

  if (message.length > 3500) {
    return {
      status: 400,
      body: { error: 'Message is too long. Please keep it under 3,500 characters.' },
    };
  }

  const botToken = env.TELEGRAM_BOT_TOKEN?.trim().replace(/^bot(?=\d+:)/i, '');
  const chatId = env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return {
      status: 500,
      body: { error: 'Telegram integration is not configured on the server.' },
    };
  }

  const subject = rawSubject || `Contact Form: Message from ${name}`;
  const formattedText = [
    '<b>New Contact Message</b>',
    '',
    `<b>Name:</b> ${escapeHtml(name)}`,
    `<b>Email:</b> ${escapeHtml(email)}`,
    `<b>Subject:</b> ${escapeHtml(subject)}`,
    '',
    '<b>Message:</b>',
    escapeHtml(message),
    '',
    '<i>Sent from codewithdhruba.app</i>',
  ].join('\n');

  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: formattedText,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(8000),
      }
    );

    const telegramData = (await telegramResponse.json().catch(() => null)) as {
      ok?: boolean;
      description?: string;
    } | null;

    if (!telegramResponse.ok || !telegramData?.ok) {
      const description = telegramData?.description;
      console.error('Telegram API error:', telegramResponse.status, description || 'Unknown error');
      return {
        status: 502,
        body: {
          error: description
            ? `Failed to deliver message to Telegram (${description}).`
            : 'Failed to deliver message to Telegram.',
        },
      };
    }

    return {
      status: 200,
      body: { ok: true },
    };
  } catch {
    return {
      status: 502,
      body: { error: 'Network error while connecting to Telegram.' },
    };
  }
}
