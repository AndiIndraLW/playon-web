import { NextResponse } from 'next/server';
import { API_BASE_URL } from '@/lib/api';

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  services?: string[];
  eventScale?: string;
  model?: string;
  timeline?: string;
  budget?: string;
  location?: string;
  message: string;
  website?: string; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') || '';
    let payload: ContactPayload;

    if (contentType.includes('application/json')) {
      payload = (await request.json()) as ContactPayload;
    } else {
      const formData = await request.formData();
      payload = {
        name: String(formData.get('name') || ''),
        email: String(formData.get('email') || ''),
        phone: String(formData.get('phone') || ''),
        company: String(formData.get('company') || ''),
        services: formData.getAll('services').map(String),
        eventScale: String(formData.get('eventScale') || ''),
        model: String(formData.get('model') || ''),
        timeline: String(formData.get('timeline') || ''),
        budget: String(formData.get('budget') || ''),
        location: String(formData.get('location') || ''),
        message: String(formData.get('message') || ''),
        website: String(formData.get('website') || ''),
      };
    }

    // Honeypot check: silently accept spam bots without processing
    if (payload.website && payload.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, message: 'Brief berhasil diterima.' },
        { status: 200 }
      );
    }

    const name = (payload.name || '').trim();
    const email = (payload.email || '').trim();
    const message = (payload.message || '').trim();

    const fieldErrors: Record<string, string> = {};

    if (!name || name.length < 2) {
      fieldErrors.name = 'Masukkan nama lengkap minimal 2 karakter.';
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Masukkan alamat email yang valid (contoh: kamu@brand.com).';
    }
    if (!message || message.length < 20) {
      fieldErrors.message = 'Ceritakan kebutuhan event atau brief kamu minimal 20 karakter.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Periksa kembali kolom yang perlu dilengkapi.',
          errors: fieldErrors,
        },
        { status: 400 }
      );
    }

    const normalizedPayload = {
      name,
      email,
      phone: (payload.phone || '').trim(),
      company: (payload.company || '').trim(),
      services: Array.isArray(payload.services) ? payload.services : [],
      eventScale: (payload.eventScale || '').trim(),
      model: (payload.model || '').trim(),
      timeline: (payload.timeline || '').trim(),
      budget: (payload.budget || '').trim(),
      location: (payload.location || '').trim(),
      message,
      submittedAt: new Date().toISOString(),
    };

    // Forward to upstream backend API if available; fail gracefully if offline
    try {
      const upstream = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(normalizedPayload),
        signal: AbortSignal.timeout(4000),
      });

      if (upstream.ok) {
        return NextResponse.json(
          {
            ok: true,
            message: 'Brief kamu sudah kami terima. Tim PlayOn akan membalas maksimal dalam 24 jam.',
          },
          { status: 200 }
        );
      }
    } catch {
      // Upstream backend may not be running in local/static environments;
      // continue gracefully and acknowledge receipt.
    }

    return NextResponse.json(
      {
        ok: true,
        message: 'Brief kamu sudah kami terima. Tim PlayOn akan membalas maksimal dalam 24 jam.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: 'Terjadi kesalahan saat memproses formulir. Silakan coba lagi atau hubungi kami via WhatsApp.',
      },
      { status: 500 }
    );
  }
}
