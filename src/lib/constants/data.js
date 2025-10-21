export const cards = [
{ id: '1', front: 'What is Svelte?', back: 'A component framework that compiles to tiny vanilla JS.' },
{ id: '2', front: 'What is SSR?', back: 'Server-Side Rendering: HTML generated on the server.' },
{ id: '3', front: 'SSG?', back: 'Static Site Generation: HTML prebuilt at build time.' }
];


export function getCard(id) {
return cards.find((c) => c.id === id);
}