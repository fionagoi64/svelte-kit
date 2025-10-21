import { json } from '@sveltejs/kit';
import { cards } from '$lib/constants/data';

export function GET() {
  return json({ cards });
}