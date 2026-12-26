export const store = {
  name: 'Shivam Cycle Store',
  address: {
    streetAddress: 'Bhairav Sthan, Aurai',
    addressLocality: 'Muzaffarpur',
    addressRegion: 'Bihar',
    addressCountry: 'IN',
  },
  displayAddress: 'Bhairav Sthan, Aurai, Muzaffarpur, Bihar, India',
  description: 'Explore new bicycles for children, teenagers and adults at Shivam Cycle Store in Aurai, Muzaffarpur, Bihar.',
  phone: '',
  whatsapp: '',
  images: { hero: '/media/hero.webp', story: '/media/story.webp', closing: '/media/closing.webp' },
  heroVideo: '',
  collections: [
    { title: 'Kids collection', image: '/media/kids.webp', alt: 'Mint green children’s bicycle with training wheels', description: 'Colourful, attractive bicycles for young riders.' },
    { title: 'Teen collection', image: '/media/teen.webp', alt: 'Blue BMX-style bicycle at a skatepark', description: 'Stylish bicycles for growing riders.' },
    { title: 'Adult collection', image: '/media/adult.webp', alt: 'Cream city bicycle with a brown saddle', description: 'Comfortable and practical bicycles for everyday rides.' },
    { title: 'Gear & sports', image: '/media/sports.webp', alt: 'Black and bronze mountain bicycle', description: 'Sporty bicycle styles for cycling enthusiasts.' },
  ],
  gallery: [
    { image: '/media/trail.webp', alt: 'Mountain biker riding a dusty ridgeline trail', title: 'Out on the trail' },
    { image: '/media/detail.webp', alt: 'Close-up of a bicycle chain and drivetrain', title: 'A closer look' },
    { image: '/media/studio.webp', alt: 'Bicycle frames and wheels in a cycling studio', title: 'The bicycle in profile' },
  ],
};
const destination = encodeURIComponent(store.name + ', ' + store.displayAddress);
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + destination;
export const mapPreview = 'https://maps.google.com/maps?q=' + destination + '&z=15&output=embed';
export const nav = [
  ['Home', '#home'], ['Our Cycles', '#cycles'], ['About Us', '#about'], ['Gallery', '#gallery'], ['Contact', '#contact'],
];
