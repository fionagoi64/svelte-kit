import { getCard } from '$lib/constants/data';
import { error } from '@sveltejs/kit';


export async function load({ params }) {
const card = getCard(params.id);
if (!card) throw error(404, 'Card not found');
return { card };
}