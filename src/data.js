const img = (id, width = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`

export const site = {
  name: 'The Aurelia Hotel',
  shortName: 'Aurelia',
  descriptor: 'Boutique Hotel',
  tagline: 'A hotel shaped by city light, quiet stone, and thoughtful service.',
  address: '14 Meridian Avenue, Old City, Tbilisi 0108, Georgia',
  phone: '+995 32 200 1122',
  email: 'stay@aureliahotel.example',
  instagram: '@aureliahotel',
  bookingUrl: '/#booking',
  dineUrl: '/restaurants-bars/',
}

export const navItems = [
  { label: 'About', path: '/about-hotel/' },
  { label: 'Rooms & Suites', path: '/rooms-suites/' },
  { label: 'Restaurants & Bars', path: '/restaurants-bars/' },
  { label: 'Meetings & Events', path: '/meetings-events/' },
  { label: 'Fitness & Wellness', path: '/fitness-wellness/' },
  { label: 'Offers', path: '/offers/' },
  { label: 'Things to Do', path: '/things-to-do/' },
  { label: 'Press', path: '/press/' },
  { label: 'Gallery', path: '/gallery/' },
]

export const utilityLinks = [
  { label: 'Contact', path: '/contact/' },
  { label: 'Location', path: '/location/' },
  { label: 'Careers', path: '/careers/' },
  { label: 'Terms & Conditions', path: '/terms-conditions/' },
  { label: 'Privacy Policy', path: '/privacy-policy/' },
]

export const heroImages = {
  home: img('photo-1566073771259-6a8506099945', 2200),
  about: img('photo-1551882547-ff40c63fe5fa', 2200),
  rooms: img('photo-1560448204-e02f11c3d0e2', 2200),
  dining: img('photo-1517248135467-4c7edcad34c4', 2200),
  events: img('photo-1540575467063-178a50c2df87', 2200),
  wellness: img('photo-1517836357463-d25dfeac3438', 2200),
  offers: img('photo-1520250497591-112f2f40a3f4', 2200),
  city: img('photo-1500530855697-b586d89ba3ee', 2200),
  gallery: img('photo-1578683010236-d716f9a3f461', 2200),
}

export const rooms = [
  {
    slug: 'classic-room-king',
    title: 'Classic Room King',
    category: 'Guest Room',
    size: '29 sqm / 312 sqft',
    image: img('photo-1578683010236-d716f9a3f461'),
    summary: 'A calm king room with tailored walnut details, a generous writing ledge, and a restful view toward the inner court.',
    long:
      'Designed for short city stays and unhurried mornings, the Classic King pairs crisp linens with tactile stone, fluted glass, and practical storage. It keeps the room compact, polished, and easy to settle into.',
    amenities: ['King bed', 'Rain shower', 'Work ledge', 'Evening turndown'],
  },
  {
    slug: 'classic-room-twin',
    title: 'Classic Room Twin',
    category: 'Guest Room',
    size: '29 sqm / 312 sqft',
    image: img('photo-1566665797739-1674de7a421a'),
    summary: 'Twin beds, warm lighting, and a quiet plan suited for friends, colleagues, and longer cultural weekends.',
    long:
      'The Classic Twin keeps the same crafted finish as the king room while giving each guest a dedicated sleep zone. A warm neutral palette and compact seating area make the room feel composed without feeling formal.',
    amenities: ['Twin beds', 'Blackout drapery', 'Walk-in shower', 'Coffee station'],
  },
  {
    slug: 'deluxe-room',
    title: 'Deluxe Room',
    category: 'Guest Room',
    size: '38 sqm / 409 sqft',
    image: img('photo-1560448204-e02f11c3d0e2'),
    summary: 'A larger room with a lounge chair, deep storage, and a layered material palette for slow evenings in.',
    long:
      'The Deluxe Room adds breathing space around the bed and a comfortable corner for reading, calls, or room-service breakfast. The room is quiet, refined, and deliberately uncluttered.',
    amenities: ['King bed', 'Lounge corner', 'Marble vanity', 'Smart TV'],
  },
  {
    slug: 'deluxe-terrace-room',
    title: 'Deluxe Terrace Room',
    category: 'Terrace Room',
    size: '41 sqm / 441 sqft',
    image: img('photo-1571003123894-1f0594d2b5d9'),
    summary: 'A private terrace adds fresh air and a city-edge rhythm to the Deluxe Room plan.',
    long:
      'Built for guests who like the day to begin outside, this room opens to a compact furnished terrace. Inside, the plan stays polished and practical with a large shower, layered lighting, and generous storage.',
    amenities: ['Private terrace', 'Outdoor seating', 'King bed', 'Club-level options'],
  },
  {
    slug: 'executive-club-room',
    title: 'Executive Club Room',
    category: 'Club Room',
    size: '54 sqm / 581 sqft',
    image: img('photo-1590490360182-c33d57733427'),
    summary: 'A residential room with additional living space and access to elevated guest services.',
    long:
      'The Executive Club Room is made for guests who use the hotel as a base for work and evenings out. It introduces a stronger living-room feel with refined finishes, a larger bath area, and discreet service touches.',
    amenities: ['Club benefits', 'Separate seating', 'Large bath area', 'Priority concierge'],
  },
  {
    slug: 'junior-club-suite',
    title: 'Junior Club Suite',
    category: 'Suite',
    size: '62 sqm / 667 sqft',
    image: img('photo-1618220179428-22790b461013'),
    summary: 'A graceful suite with a relaxed salon area, oversized windows, and an elegant transition from rest to entertaining.',
    long:
      'The Junior Club Suite gives the room a more residential pace. The sleeping area and sitting space remain connected, while lighting and furniture placement create distinct moments for work, rest, and hosting.',
    amenities: ['Salon seating', 'Club benefits', 'Double vanity', 'Dining nook'],
  },
  {
    slug: 'executive-club-suite',
    title: 'Executive Club Suite',
    category: 'Suite',
    size: '76 sqm / 818 sqft',
    image: img('photo-1600585154340-be6161a56a0c'),
    summary: 'A full suite with a defined living room, private balcony, and a composed palette of stone, textile, and brass.',
    long:
      'The Executive Club Suite is built around separation and ease. Guests can receive visitors in the living room, close the bedroom when needed, and step outside for a quiet view over the district.',
    amenities: ['Separate living room', 'Private balcony', 'Powder room', 'Premium minibar'],
  },
  {
    slug: 'grand-club-suite',
    title: 'Grand Club Suite',
    category: 'Signature Suite',
    size: '94 sqm / 1011 sqft',
    image: img('photo-1600607687939-ce8a6c25118c'),
    summary: 'An expansive suite with a generous living area, dramatic bathing space, and high-service arrival.',
    long:
      'The Grand Club Suite is quiet luxury at a larger scale. It is suited for long stays, private celebrations, or guests who want space that feels considered from morning coffee through late-night conversation.',
    amenities: ['Large living room', 'Statement bathroom', 'Dining table', 'Personalized arrival'],
  },
  {
    slug: 'presidential-suite',
    title: 'Aurelia Presidential Suite',
    category: 'Presidential Suite',
    size: '248 sqm / 2670 sqft',
    image: img('photo-1600566753190-17f0baa2a6c3'),
    summary: 'The house suite: private dining, a terrace salon, city views, and a complete residential plan for hosting.',
    long:
      'The Presidential Suite is the hotel at its most ceremonial. It combines private living, dining, work, and sleeping rooms with a terrace for rare city views and a service rhythm tailored to each stay.',
    amenities: ['Private dining', 'Terrace salon', 'Butler service', 'City-view bath'],
  },
]

export const restaurants = [
  {
    slug: 'grand-salon',
    title: 'Grand Salon',
    cuisine: 'Georgian, European',
    image: img('photo-1552566626-52f8b828add9'),
    summary: 'A polished all-day dining room where Georgian produce meets European pacing and tableside ritual.',
    long:
      'Grand Salon is the hotel dining room for long breakfasts, celebratory lunches, and elegant dinners. The menu balances familiar European technique with Georgian ingredients, seasonal salads, roasted meats, and desserts finished at the table.',
  },
  {
    slug: 'solari',
    title: 'Solari',
    cuisine: 'Italian, European',
    image: img('photo-1414235077428-338989a2e8c0'),
    summary: 'An Italian restaurant built around handmade pasta, polished service, and leisurely conversation.',
    long:
      'Solari brings bright Italian cooking into a warm, low-lit room. Expect handmade pasta, grilled seafood, aperitivo cocktails, and a wine list that moves easily from Georgia to Piedmont and Sicily.',
  },
  {
    slug: 'ember-room',
    title: 'Ember Room',
    cuisine: 'Steakhouse, American',
    image: img('photo-1544025162-d76694265947'),
    summary: 'Open-flame cooking, dry-aged cuts, and a confident room made for late dinners.',
    long:
      'Ember Room is about fire and precision. The kitchen works with premium beef, lobster, smoked vegetables, and crisp sides, served in a room of dark timber, brass light, and a strong bar program.',
  },
  {
    slug: 'luma-thai',
    title: 'Luma Thai',
    cuisine: 'Asian',
    image: img('photo-1559329007-40df8a9345d8'),
    summary: 'Thai home cooking with bright herbs, fragrant broths, and a relaxed dining-room tempo.',
    long:
      'Luma Thai keeps the food expressive and balanced: lemongrass, lime leaf, charcoal, coconut, chilli, and soft herbs. It is casual enough for lunch and refined enough for dinner.',
  },
  {
    slug: 'veranda-jazz-club',
    title: 'Veranda Jazz Club',
    cuisine: 'Music, Cocktails',
    image: img('photo-1514933651103-005eec06c04b'),
    summary: 'A late-night club for live sets, low tables, and cocktails with a clean, classic backbone.',
    long:
      'Veranda Jazz Club gathers musicians, hotel guests, and locals around a compact stage. The room is intimate, the programming changes weekly, and the drinks list keeps pace with the music.',
  },
  {
    slug: 'meridian-rooftop',
    title: 'Meridian Rooftop Bar',
    cuisine: 'Rooftop, Cocktails',
    image: img('photo-1566417713940-fe7c737a9ef2'),
    summary: 'A rooftop bar for sunset drinks, city lights, and a slower kind of evening.',
    long:
      'Meridian Rooftop Bar frames the skyline with low seating, polished service, and a cocktail list built around citrus, herbs, and Georgian spirits. It is the hotel at golden hour.',
  },
  {
    slug: 'archive-wine-library',
    title: 'Archive Wine Library',
    cuisine: 'Wine, Small Plates',
    image: img('photo-1510812431401-41d2bd2722f3'),
    summary: 'A quiet wine room with rare Georgian bottles, books, and small plates for lingering.',
    long:
      'Archive Wine Library is part cellar, part reading room. Guests can taste amber wines, small-production reds, and mineral whites with a compact menu of cheeses, breads, preserves, and cured dishes.',
  },
  {
    slug: 'courtyard-bar',
    title: 'Courtyard Bar & Lounge',
    cuisine: 'Mixed',
    image: img('photo-1543007630-9710e4a00a20'),
    summary: 'An indoor courtyard lounge for coffee, aperitifs, and quietly theatrical cocktails.',
    long:
      'Courtyard Bar & Lounge sits at the center of the house. It moves from daytime coffee to evening cocktails with an easy rhythm, soft seating, and a ceiling of filtered light.',
  },
]

export const wellness = [
  {
    slug: 'gym',
    title: 'Gym at Aurelia',
    image: img('photo-1517836357463-d25dfeac3438'),
    summary: 'A compact, high-spec gym with strength training, cardio, and personal coaching on request.',
    details: ['Daily access for hotel guests', 'Personal training appointments', 'Strength and mobility equipment'],
  },
  {
    slug: 'wellness-studio',
    title: 'Wellness Studio',
    image: img('photo-1544161515-4ab6ce6db874'),
    summary: 'Massage, recovery, and body treatments in a calm studio above the street.',
    details: ['Massage treatments', 'Recovery therapies', 'Couples appointments'],
  },
  {
    slug: 'reset-programme',
    title: 'Reset Programme',
    image: img('photo-1518611012118-696072aa579a'),
    summary: 'A focused thirty-day programme combining movement, nutrition guidance, and recovery.',
    details: ['Training plan', 'Nutrition consultation', 'Weekly progress sessions'],
  },
]

export const offers = [
  {
    slug: 'book-direct-credit',
    title: 'Book Direct and Receive Hotel Credit',
    status: 'Ongoing',
    image: img('photo-1520250497591-112f2f40a3f4'),
    summary: 'Reserve through the hotel and receive credit to use across dining, wellness, and in-room experiences.',
    terms: 'Credit is issued at check-in and can be redeemed during the same stay. Blackout dates may apply.',
  },
  {
    slug: 'suite-weekend',
    title: 'Suite Weekend',
    status: 'Seasonal',
    image: img('photo-1590490360182-c33d57733427'),
    summary: 'A suite stay with late checkout, breakfast, and a welcome bottle from the wine library.',
    terms: 'Available Friday through Sunday, subject to suite availability.',
  },
  {
    slug: 'city-and-table',
    title: 'City and Table',
    status: 'Ongoing',
    image: img('photo-1517248135467-4c7edcad34c4'),
    summary: 'Pair two nights in the city with dinner for two at Grand Salon or Solari.',
    terms: 'Advance reservation required. Dinner excludes rare wine and tasting-menu supplements.',
  },
  {
    slug: 'long-stay-residence',
    title: 'Long Stay Residence',
    status: 'Extended Stay',
    image: img('photo-1560448204-e02f11c3d0e2'),
    summary: 'Preferential rates for stays of seven nights or more with laundry and workspace benefits.',
    terms: 'Available for selected room types and suites.',
  },
]

export const attractions = [
  {
    slug: 'old-city-walk',
    title: 'Where the old city folds inward',
    distance: '0.6 mi / 1 km from the hotel',
    image: img('photo-1533105079780-92b9be482077'),
    summary: 'Balconies, courtyards, bathhouse domes, and narrow streets make a layered first walk from the hotel.',
  },
  {
    slug: 'fortress-ridge',
    title: 'Up to the fortress ridge',
    distance: '1.4 mi / 2.2 km from the hotel',
    image: img('photo-1500530855697-b586d89ba3ee'),
    summary: 'Ride the cable car toward the ridge for long views, stone paths, and dinner back in the old quarter.',
  },
  {
    slug: 'sulfur-baths',
    title: 'Where the hot waters rise',
    distance: '1.5 mi / 2.4 km from the hotel',
    image: img('photo-1528164344705-47542687000d'),
    summary: 'The bath district is a timeless city ritual: brick domes, private rooms, scrubs, and warm mineral water.',
  },
  {
    slug: 'opera-avenue',
    title: 'A night along the avenue',
    distance: '0.4 mi / 0.6 km from the hotel',
    image: img('photo-1494526585095-c41746248156'),
    summary: 'The city avenue gathers opera, galleries, plane trees, theatres, and cafes in one walkable line.',
  },
  {
    slug: 'river-bridge',
    title: 'Across the glass bridge',
    distance: '0.8 mi / 1.3 km from the hotel',
    image: img('photo-1500534314209-a25ddb2bd429'),
    summary: 'A modern river crossing leads to parks, old lanes, and the skyline at dusk.',
  },
  {
    slug: 'ancient-capital',
    title: 'Where the country began',
    distance: '12.5 mi / 20 km from the hotel',
    image: img('photo-1464822759023-fed622ff2c3b'),
    summary: 'A half-day journey reaches ancient churches, hilltop views, and a quieter rhythm outside the capital.',
  },
]

export const press = [
  {
    slug: 'design-review',
    title: 'The Aurelia Hotel sets a new benchmark for Georgian city stays',
    source: 'Urban Travel Review',
    image: img('photo-1551882547-ff40c63fe5fa'),
    summary: 'A considered look at the hotel architecture, rooms, and restrained hospitality language.',
  },
  {
    slug: 'grand-salon-list',
    title: "Grand Salon named among the region's most compelling dining rooms",
    source: 'Table Notes',
    image: img('photo-1552566626-52f8b828add9'),
    summary: 'The publication highlights the restaurant program and its balance of local ingredients and European polish.',
  },
  {
    slug: 'rooftop-opening',
    title: 'Meridian Rooftop brings late-night elegance to the city skyline',
    source: 'The Weekend Journal',
    image: img('photo-1566417713940-fe7c737a9ef2'),
    summary: 'Coverage of the rooftop bar, cocktail list, and summer event calendar.',
  },
  {
    slug: 'suite-feature',
    title: 'Inside the house suite at The Aurelia Hotel',
    source: 'Design Ledger',
    image: img('photo-1600566753190-17f0baa2a6c3'),
    summary: 'A room-by-room tour of the Presidential Suite and its residential approach to service.',
  },
  {
    slug: 'wellness-city',
    title: 'Wellness without leaving the avenue',
    source: 'Stay Quarterly',
    image: img('photo-1544161515-4ab6ce6db874'),
    summary: 'A feature on the gym, studio treatments, and the hotel reset programme.',
  },
  {
    slug: 'best-new-hotels',
    title: 'Best new boutique hotels for design-led travellers',
    source: 'Compass Magazine',
    image: img('photo-1578683010236-d716f9a3f461'),
    summary: 'A round-up of new city hotels with strong interiors, dining, and walkable locations.',
  },
]

export const gallery = [
  { title: 'Hotel Facade', category: 'House', image: heroImages.about },
  { title: 'Classic King Room', category: 'Rooms', image: rooms[0].image },
  { title: 'Deluxe Room', category: 'Rooms', image: rooms[2].image },
  { title: 'Junior Club Suite', category: 'Suites', image: rooms[5].image },
  { title: 'Presidential Suite', category: 'Suites', image: rooms[8].image },
  { title: 'Grand Salon', category: 'Dining', image: restaurants[0].image },
  { title: 'Solari', category: 'Dining', image: restaurants[1].image },
  { title: 'Ember Room', category: 'Dining', image: restaurants[2].image },
  { title: 'Veranda Jazz Club', category: 'Bars', image: restaurants[4].image },
  { title: 'Meridian Rooftop', category: 'Bars', image: restaurants[5].image },
  { title: 'Gym', category: 'Wellness', image: wellness[0].image },
  { title: 'Wellness Studio', category: 'Wellness', image: wellness[1].image },
  { title: 'Event Hall', category: 'Events', image: heroImages.events },
  { title: 'Old City Walk', category: 'City', image: attractions[0].image },
]

export const eventSpaces = [
  'Meridian Ballroom',
  'Republic Hall',
  'Boardroom One',
  'Private Dining Room',
  'Rooftop Terrace',
  'Presidential Salon',
  'Courtyard Lounge',
  'Archive Wine Library',
]

export const stories = [
  {
    title: 'A morning in Grand Salon',
    category: 'Taste',
    image: restaurants[0].image,
    summary: 'Coffee, soft light, and breakfast that turns into a longer table.',
    path: '/restaurants-bars/grand-salon/',
  },
  {
    title: 'An afternoon in the wine library',
    category: 'Taste',
    image: restaurants[6].image,
    summary: 'Rare bottles, quiet pages, and a Georgian amber wine worth remembering.',
    path: '/restaurants-bars/archive-wine-library/',
  },
  {
    title: 'Below the ridge',
    category: 'Wander',
    image: attractions[1].image,
    summary: 'A walk up, a cable car down, and dinner waiting near the river.',
    path: '/things-to-do/fortress-ridge/',
  },
]
