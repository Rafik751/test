import { NextResponse } from 'next/server';
import { getPages } from '../../../lib/content';

export async function GET() {
  try {
    const pages = getPages();
    return NextResponse.json(pages);
  } catch (error) {
    console.error('Error fetching pages:', error);
    return NextResponse.json(
      { error: 'فشل في جلب الصفحات' },
      { status: 500 }
    );
  }
}