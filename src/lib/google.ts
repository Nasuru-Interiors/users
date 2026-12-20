// Google Business Profile details, copied from the live listing:
// https://maps.google.com/?cid=7685319039278750006
// Update the rating, review count and reviews when they change on Google; keep them
// identical to the listing (never round up or invent figures).

export const GOOGLE_PROFILE = {
  rating: 5.0,
  reviewCount: 27,
  checkedOn: '20 December 2026',
  /** Opens the listing on Google Maps. */
  mapsUrl: 'https://maps.google.com/?cid=7685319039278750006',
  /** Opens the listing straight on its Reviews tab, where "Write a review" sits. */
  reviewsUrl:
    'https://www.google.com/maps/place/Nasuru+Interiors/@6.5364239,3.3519931,17z/data=!4m8!3m7!1s0x103b8d1cd0ecdb5f:0x6aa7bcf299c19936!8m2!3d6.5364239!4d3.3519931!9m1!1b1',
  lat: 6.5364239,
  lng: 3.3519931,
  /** Name + street as Google lists them, so the map embed resolves to the business pin. */
  mapsQuery: 'Nasuru Interiors, 15 Silver St, Mushin, Lagos',
};

/** Opening hours as listed on Google (24h, Lagos time). */
export const OPENING_HOURS = {
  days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '08:00',
  closes: '18:00',
  label: 'Monday to Saturday, 8am to 6pm. Closed on Sunday.',
};

/** Selected Google reviews, quoted as written (emoji removed). Surname shortened to an initial. Newest first. */
export const GOOGLE_REVIEWS: { author: string; text: string; when: string }[] = [
  {
    author: 'Oluwatosin A.',
    text: "I had a really lovely experience with Nasuru Interiors. Fast service, warm reception and exceptional customer service. I'm definitely impressed. Keep it up!",
    when: 'December 2026',
  },
  {
    author: 'Evans O.',
    text: "I got my interior materials from Nasuru Interiors and everything went smoothly. Good prices, quality products and friendly service. I'll definitely shop with them again!",
    when: 'December 2026',
  },
  {
    author: 'Desmond E.',
    text: 'Great experience with Nasuru Interiors! Good quality products, reasonable prices and excellent customer service.',
    when: 'December 2026',
  },
  {
    author: 'Afolabi O.',
    text: 'This was my first time buying from Nasuru Interiors, and the experience was encouraging. Their team was helpful, and I was satisfied with my purchase.',
    when: 'November 2026',
  },
  {
    author: 'Eghosa E.',
    text: 'I purchased some materials for my home renovation and I am pleased with the outcome.',
    when: 'November 2026',
  },
  {
    author: 'Olorogun P.',
    text: 'I got fluted wall panels for my interior project and I love the appearance.',
    when: 'November 2026',
  },
  {
    author: "D'Emmanuel A.",
    text: 'His services are top notch. I recommend their products and services.',
    when: 'November 2026',
  },
  {
    author: 'Akachukwu K.',
    text: 'Exceptional service, attention to details and patient with my imagination and in the end satisfactory.',
    when: 'October 2026',
  },
  {
    author: 'Nmesoma E.',
    text: 'I got a marble sheet for my house and honestly I loved it so much… the color and thickness was topnotch.',
    when: 'October 2026',
  },
  {
    author: 'Chibuzo M.',
    text: "Supplied this and I really love it. I'll post the finishing later. Thumbs up to the team at Nasuru.",
    when: 'October 2026',
  },
  {
    author: 'Benedicta O.',
    text: 'I bought UV marble sheets from them and the goods were delivered without me even going to their office. I recommend Nasuru Interiors and I trust them.',
    when: 'October 2026',
  },
  {
    author: 'Ogbodo M.',
    text: 'I bought marble sheets from Nasuru Interiors and they delivered on time.',
    when: 'October 2026',
  },
];
