export const site = {
    name: 'Smile Please Photography',
    tagline: 'Photography & Event Organization',
    slogan: 'Capturing Moments, Creating Memories, Telling Stories Forever',
    phone: '+91 82205 46619',
    whatsapp: '918220546619',
    email: 'canuplssmile1993@gmail.com',
    address: 'Agni Bazaar, Avudayar Kovil Road, Appolo Medical Opposite, Aranthangi - 614616',
    socials: ['Instagram', 'Facebook', 'YouTube']
};
const img = n => `/images/${n}.jpeg`;
export const categories = ['Wedding Photography', 'Pre-Wedding', 'Cinematography', 'Events & Stage', 'Album Design'];
export const gallery = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n, i) => ({ id: n, src: img(n), title: ['Haldi morning', 'Garden vows', 'Evening sangeet', 'Mehendi hands', 'Temple procession', 'Golden hour portrait', 'Reception toast', 'Engagement ring', 'Birthday candles', 'Stage lighting', 'Floral mandap', 'Couple at dusk'][i], category: categories[i % categories.length], tall: [0, 3, 4, 7, 10].includes(i) }));
export const services = [
    ['Wedding Photography', 'Candid and traditional coverage from the first ritual to the last dance.', ['Full-day coverage', 'Candid and traditional shots', 'Online gallery delivery'], 1],
    ['Pre-Wedding Shoots', 'Relaxed portraits at locations that mean something to you.', ['Location planning', 'Outfit changes', 'Edited photo set'], 6],
    ['Cinematography (Weddings)', 'A film of your wedding day, with sound and story.', ['Highlight film', 'Full ceremony coverage', 'Cinematic editing'], 5],
    ['Cinematography (Short Films)', 'Short films with a story, planned and shot with care.', ['Concept and script support', 'Professional shooting', 'Colour grading and edit'], 8],
    ['Events & Stage Photography', 'Birthdays, receptions, functions and stage events captured as they happen.', ['Candid event coverage', 'Stage and guest portraits', 'Quick previews'], 9],
    ['Album Designing & Editing', 'Beautiful albums designed from your best moments.', ['Custom layout design', 'Photo retouching and editing', 'Print-ready files'], 10]
].map(([title, text, features, n]) => ({ title, text, features, src: img(n) }));
export const packages = [{ name: 'Basic', price: '₹45,000', items: ['1 photographer', 'One event day', '150 edited photos', 'Online gallery'] }, { name: 'Premium', price: '₹1,00,000', featured: true, items: ['2 photographers', 'Two event days', '400 edited photos', 'Highlight film', 'Printed album'] }, { name: 'Luxury', price: 'Contact for price', items: ['Full team', 'Three event days', 'Unlimited edits', 'Cinematic film', 'Album design'] }];
export const testimonials = [{ name: 'Sample Client One', text: 'Replace this with a real review from one of your clients.' }, { name: 'Sample Client Two', text: 'Replace this with a real review from one of your clients.' }, { name: 'Sample Client Three', text: 'Replace this with a real review from one of your clients.' }];
export const reasons = [['Professional team', 'Experienced photographers and filmmakers who work as one crew.'], ['Creative storytelling', 'We shoot the in-between moments, not only the poses.'], ['Premium quality', 'Careful colour work and well-designed albums.'], ['Memorable experiences', 'You enjoy your day while we handle the rest.']];
export const team = [['Team Member One', 'Lead photographer', 4], ['Team Member Two', 'Cinematographer', 11], ['Team Member Three', 'Album designer', 3]];