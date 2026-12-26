import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (body.website) {
    return NextResponse.json({ success: true });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const description = String(body.description || '').trim();

  if (!name || (!email && !body.phone) || !description) {
    return NextResponse.json({ error: 'Name, email or phone and project description are required.' }, { status: 400 });
  }

  if (!/^\\S+@\\S+\\.\\S+$/.test(email)) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  if (!apiKey || !from) {
    return NextResponse.json({ error: 'Email delivery is not configured.' }, { status: 503 });
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${String(body.phone || '').trim() || 'Not provided'}`,
    `Services: ${String(body.services || '').trim() || 'Not provided'}`,
    `Commercial scope: ${String(body.budget || '').trim() || 'Not provided'}`,
    `Timeline: ${String(body.timeline || '').trim() || 'Not provided'}`,
    '',
    'Project description:',
    description,
  ].join('\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [process.env.ENQUIRY_TO || 'hello@digiinfusion.com'],
      reply_to: email,
      subject: `Website enquiry from ${name}`,
      text,
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: 'Email delivery failed.' }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
