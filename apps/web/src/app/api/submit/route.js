import { NextResponse } from 'next/server';
import { createSubmission } from '@/lib/ordersStore';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const { type, payload } = await request.json();

    if (!type || !payload) {
      return NextResponse.json({ success: false, error: 'Missing submission payload' }, { status: 400 });
    }

    const record = await createSubmission(type, payload);
    return NextResponse.json({ success: true, record });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to submit form' },
      { status: 500 },
    );
  }
}
