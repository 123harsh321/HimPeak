export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1920&q=80';

export const EDITORIAL_IMAGE =
  'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80';

export const WHY_US_BG =
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=80';

export const READY_CTA_BG =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80';

export const FOOTER_BG =
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80';

export const DESTINATIONS = [
  'All Destinations',
  'Manali & Solang',
  'Shimla & Kufri',
  'Spiti Valley',
  'Kasol & Tosh',
  'Dharamshala & Bir',
  'Nainital & Corbett',
  'Rishikesh & Mussoorie',
  'Auli & Chopta',
];

export const TRAVEL_CATEGORIES = [
  {
    id: 'Family Vacation',
    title: 'Family Vacations',
    subtitle: 'Kid-friendly resorts, scenic toy trains & private Innova transfers across Shimla, Manali & Nainital.',
    cta: 'Explore Family Tours',
    image: 'https://images.unsplash.com/photo-1593181629936-11c609b8db9b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'Adventure & Treks',
    title: 'Adventure & Treks',
    subtitle: 'High-altitude passes in Spiti, river rafting in Rishikesh & snow treks in Auli and Chopta.',
    cta: 'View Adventure Trips',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'Honeymoon & Couple',
    title: 'Honeymoon & Couple Retreats',
    subtitle: 'Candlelight mountain dinners, valley-view wooden cottages & private sightseeing in Mussoorie and Manali.',
    cta: 'Plan Romantic Escape',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'Workation & Slow Travel',
    title: 'Workations & Slow Travel',
    subtitle: 'High-speed Wi-Fi homestays, pine-forest cafes & peaceful stays in Bir Billing, Kasol & Landour.',
    cta: 'Discover Slow Stays',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
  },
];

export const PACKAGES = [
  {
    id: 'manali-solang-atal',
    title: 'Manali, Solang Valley & Atal Tunnel Escape',
    state: 'Himachal Pradesh',
    destination: 'Manali & Solang',
    duration: '5 Days / 4 Nights',
    days: 5,
    price: 14999,
    originalPrice: 18500,
    rating: 4.9,
    reviews: 342,
    category: 'Family Vacation',
    badge: 'Bestseller',
    pickupCities: ['Delhi', 'Chandigarh'],
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80',
    highlights: [
      'Private AC Sedan / Innova Crysta from Chandigarh or Delhi Volvo',
      'Solang Valley snow activities & Atal Tunnel drive to Sissu',
      'Hadimba Devi Temple, Old Manali cafes & Vashisht Hot Springs',
      'Handpicked 4-star mountain-view resort with breakfast & dinner',
    ],
    inclusions: [
      '4 Nights accommodation in a valley-view boutique resort',
      'Daily buffet breakfast and 4 home-style Himachali dinners',
      'All sightseeing by private cab with local Himachal driver',
      'Atal Tunnel & Sissu permit charges, tolls, and parking',
    ],
    exclusions: [
      'Airfare or train tickets to Delhi/Chandigarh',
      'Adventure sports fees (paragliding, skiing, ATV rides)',
      'Personal expenses, lunches & monument entry tickets',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Manali & Mall Road', desc: 'Arrive via overnight Volvo or Chandigarh pickup. Check in, rest, and explore Mall Road & Van Vihar.' },
      { day: 'Day 2', title: 'Local Manali & Old Manali', desc: 'Visit Hadimba Temple, Manu Temple, Tibetan Monastery, and enjoy riverside cafes in Old Manali.' },
      { day: 'Day 3', title: 'Solang Valley, Atal Tunnel & Sissu', desc: 'Drive through the iconic Atal Tunnel to Sissu Waterfall in Lahaul and enjoy snow activities at Solang.' },
      { day: 'Day 4', title: 'Kullu & Naggar Castle', desc: 'Optional river rafting in Kullu, shawl factory visit, and sunset views from historic Naggar Castle.' },
      { day: 'Day 5', title: 'Departure with Mountain Memories', desc: 'Breakfast with Beas valley views followed by drop-off at Manali Volvo stand or Chandigarh.' },
    ],
  },
  {
    id: 'spiti-chandratal-circuit',
    title: 'Spiti Valley & Chandratal Lake Expedition',
    state: 'Himachal Pradesh',
    destination: 'Spiti Valley',
    duration: '7 Days / 6 Nights',
    days: 7,
    price: 24999,
    originalPrice: 29999,
    rating: 4.9,
    reviews: 218,
    category: 'Adventure & Treks',
    badge: 'Top Rated',
    pickupCities: ['Chandigarh', 'Shimla'],
    image: 'https://images.unsplash.com/photo-1589793907316-f94025b46850?auto=format&fit=crop&w=900&q=80',
    highlights: [
      'Iconic Key Monastery, Kibber & highest post office in Hikkim',
      'Stargazing camp beside crescent-shaped Chandratal Lake',
      'Experienced Spiti mountain captain & Tempo Traveller / SUV',
      'Oxygen cylinder & acclimatization-first itinerary via Shimla',
    ],
    inclusions: [
      '6 Nights in verified homestays, boutique hotels & Chandratal camps',
      'Daily breakfast & dinner with warm local Spitian hospitality',
      'Experienced mountain driver + Inner Line Permits',
      'First-aid kit and portable oxygen support in vehicle',
    ],
    exclusions: [
      'Lunches en route & personal snacks',
      'Travel insurance & emergency evacuation costs',
      'Monastery camera fees or tips',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Shimla to Sangla / Chitkul', desc: 'Scenic Kinnaur drive along the Sutlej river to India’s last inhabited border village, Chitkul.' },
      { day: 'Day 2', title: 'Chitkul to Kalpa', desc: 'Morning walk by Baspa river and drive to Kalpa for dramatic Kinner Kailash views.' },
      { day: 'Day 3', title: 'Kalpa to Kaza via Nako & Tabo', desc: 'Cross Nako Lake and visit the 1,000-year-old Tabo Monastery before reaching Kaza.' },
      { day: 'Day 4', title: 'Kaza High-Altitude Villages', desc: 'Visit Key Monastery, Chicham Bridge, Langza Buddha statue, Komic & Hikkim Post Office.' },
      { day: 'Day 5', title: 'Pin Valley & Mud Village', desc: 'Explore the serene green landscapes of Pin Valley National Park and Kungri Monastery.' },
      { day: 'Day 6', title: 'Kaza to Chandratal Lake via Kunzum Pass', desc: 'Cross Kunzum La (4,551m) and camp near the turquoise waters of Chandratal.' },
      { day: 'Day 7', title: 'Chandratal to Manali / Chandigarh', desc: 'Drive through Atal Tunnel into Manali for onward departure.' },
    ],
  },
  {
    id: 'nainital-corbett-retreat',
    title: 'Nainital, Bhimtal & Jim Corbett Wildlife',
    state: 'Uttarakhand',
    destination: 'Nainital & Corbett',
    duration: '5 Days / 4 Nights',
    days: 5,
    price: 15499,
    originalPrice: 19200,
    rating: 4.8,
    reviews: 194,
    category: 'Family Vacation',
    badge: 'Family Favorite',
    pickupCities: ['Delhi', 'Dehradun'],
    image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=900&q=80',
    highlights: [
      'Boating on Naini Lake & cable car ride to Snow View Point',
      'Early-morning open Gypsy Jungle Safari in Jim Corbett',
      'Lakes tour covering Bhimtal, Sattal & Naukuchiatal',
      'Family-friendly wildlife resort with pool & bonfire',
    ],
    inclusions: [
      '2 Nights in Nainital lake-view hotel + 2 Nights in Corbett resort',
      'Daily breakfast & dinner',
      '1 Morning Jeep Safari in Corbett (Bijrani / Jhirna zone)',
      'Private AC vehicle from Delhi NCR and back',
    ],
    exclusions: [
      'Naini Lake boating & ropeway tickets',
      'Additional safari zones or elephant rides',
      'Personal expenses and lunches',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Delhi to Nainital', desc: 'Morning pickup from Delhi NCR. Reach Nainital by afternoon, enjoy Mall Road & Naini Lake boat ride.' },
      { day: 'Day 2', title: 'Nainital Lakes & Snow View', desc: 'Visit Snow View Point via cable car, Naina Devi Temple, Eco Cave Gardens & Bhimtal.' },
      { day: 'Day 3', title: 'Nainital to Jim Corbett', desc: 'Scenic descent to Ramnagar. Check into your jungle resort and enjoy evening nature walk.' },
      { day: 'Day 4', title: 'Corbett Jeep Safari & Garjiya Temple', desc: '6 AM open Gypsy safari into Corbett Tiger Reserve, followed by Corbett Falls & Kosi river.' },
      { day: 'Day 5', title: 'Return to Delhi', desc: 'Leisurely breakfast and comfortable drive back to Delhi.' },
    ],
  },
  {
    id: 'rishikesh-mussoorie-bliss',
    title: 'Rishikesh, Haridwar & Mussoorie Bliss',
    state: 'Uttarakhand',
    destination: 'Rishikesh & Mussoorie',
    duration: '5 Days / 4 Nights',
    days: 5,
    price: 13499,
    originalPrice: 16800,
    rating: 4.9,
    reviews: 276,
    category: 'Honeymoon & Couple',
    badge: 'Popular',
    pickupCities: ['Delhi', 'Dehradun', 'Haridwar'],
    image: 'https://images.unsplash.com/photo-1588416936097-41850ab3d86d?auto=format&fit=crop&w=900&q=80',
    highlights: [
      'Evening Ganga Aarti at Triveni Ghat & Laxman Jhula walk',
      '16 km Ganga River Rafting in Shivpuri (optional)',
      'Queen of Hills Mussoorie: Kempty Falls, Gun Hill & Landour',
      'Cozy hill-view boutique stays in both destinations',
    ],
    inclusions: [
      '2 Nights in Rishikesh riverside resort + 2 Nights in Mussoorie',
      'Daily breakfast & dinner',
      'Private cab for Haridwar, Rishikesh & Mussoorie circuit',
      'All driver allowances, tolls & hill taxes',
    ],
    exclusions: [
      'River rafting or bungee jumping fees',
      'Ropeway tickets at Gun Hill',
      'Lunches & personal expenses',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Delhi to Rishikesh & Ganga Aarti', desc: 'Arrive in Rishikesh, check into riverside stay, and attend serene evening Ganga Aarti.' },
      { day: 'Day 2', title: 'Rishikesh Adventure & Beatles Ashram', desc: 'Optional morning rafting at Shivpuri, visit Beatles Ashram, Parmarth Niketan & riverside cafes.' },
      { day: 'Day 3', title: 'Drive to Mussoorie via Dehradun', desc: 'Ascend to Mussoorie, stroll Camel’s Back Road and watch the winterline sunset.' },
      { day: 'Day 4', title: 'Landour Bakehouse & Kempty Falls', desc: 'Morning walk in pine-lined Landour, Lal Tibba viewpoint, Company Garden & Kempty Falls.' },
      { day: 'Day 5', title: 'Departure to Dehradun / Delhi', desc: 'Drop-off at Dehradun airport/station or drive back to Delhi.' },
    ],
  },
  {
    id: 'shimla-kufri-narkanda',
    title: 'Shimla, Kufri & Narkanda Heritage Trail',
    state: 'Himachal Pradesh',
    destination: 'Shimla & Kufri',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 11499,
    originalPrice: 14000,
    rating: 4.7,
    reviews: 165,
    category: 'Family Vacation',
    pickupCities: ['Delhi', 'Chandigarh'],
    image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=900&q=80',
    highlights: [
      'Colonial walk across The Ridge, Christ Church & Jakhoo Temple',
      'Apple orchards & Hatu Peak panoramic drive in Narkanda',
      'Kufri Himalayan Nature Park & pony ride',
      'Heritage-style boutique hotel near Mall Road',
    ],
    inclusions: [
      '3 Nights stay in Shimla with breakfast & dinner',
      'Private cab from Chandigarh / Kalka railway station',
      'Guided Shimla heritage walk',
    ],
    exclusions: [
      'Kalka-Shimla Toy Train ticket (available on request)',
      'Pony rides & adventure park tickets in Kufri',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Chandigarh / Kalka to Shimla', desc: 'Scenic mountain drive through pine forests. Evening stroll on The Ridge and Mall Road.' },
      { day: 'Day 2', title: 'Kufri & Jakhoo Hill', desc: 'Visit Kufri Fun World, Himalayan Nature Park, and Jakhoo Temple for panoramic views.' },
      { day: 'Day 3', title: 'Narkanda & Hatu Peak Excursion', desc: 'Day trip to Narkanda’s apple orchards and Hatu Mata Temple at 3,400m.' },
      { day: 'Day 4', title: 'Departure', desc: 'Morning breakfast and drop-off at Chandigarh or Kalka.' },
    ],
  },
  {
    id: 'kasol-kheerganga-tosh',
    title: 'Kasol, Tosh & Kheerganga Pine Retreat',
    state: 'Himachal Pradesh',
    destination: 'Kasol & Tosh',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 9999,
    originalPrice: 12500,
    rating: 4.8,
    reviews: 310,
    category: 'Workation & Slow Travel',
    badge: 'Value Pick',
    pickupCities: ['Delhi', 'Chandigarh'],
    image: 'https://images.unsplash.com/photo-1586500036706-41963de24d8b?auto=format&fit=crop&w=900&q=80',
    highlights: [
      'Parvati Valley riverside wooden chalets in Kasol & Tosh',
      'Guided Kheerganga forest trek & natural hot water springs',
      'Manikaran Sahib Gurudwara & Chalal pine trail',
      'Bonfire evenings with acoustic music & local Himachali food',
    ],
    inclusions: [
      '2 Nights in Kasol riverside camp/hotel + 1 Night in Kheerganga/Tosh',
      'Daily breakfast & dinner',
      'Local trek guide for Kheerganga',
      'Volvo transfers from Delhi / Chandigarh to Bhuntar',
    ],
    exclusions: [
      'Cafe meals in Kasol & Tosh',
      'Porter or mule charges if opted',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrive in Kasol & Chalal Walk', desc: 'Morning arrival at Bhuntar, transfer to Kasol. Walk across the suspension bridge to Chalal.' },
      { day: 'Day 2', title: 'Barshaini to Kheerganga Trek', desc: 'Drive to Barshaini and trek 12 km through waterfalls and pine forests to Kheerganga.' },
      { day: 'Day 3', title: 'Descend to Tosh Village', desc: 'Soak in the hot springs, descend to Barshaini, and explore picturesque Tosh village.' },
      { day: 'Day 4', title: 'Manikaran Sahib & Return', desc: 'Visit Manikaran Gurudwara and catch evening Volvo back to Delhi/Chandigarh.' },
    ],
  },
  {
    id: 'dharamshala-bir-billing',
    title: 'Dharamshala, McLeodGanj & Bir Billing',
    state: 'Himachal Pradesh',
    destination: 'Dharamshala & Bir',
    duration: '5 Days / 4 Nights',
    days: 5,
    price: 13999,
    originalPrice: 17200,
    rating: 4.9,
    reviews: 184,
    category: 'Workation & Slow Travel',
    pickupCities: ['Delhi', 'Chandigarh', 'Pathankot'],
    image: 'https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=900&q=80',
    highlights: [
      'Dalai Lama Temple, Bhagsu Waterfall & Naddi Sunset Point',
      'Tandem Paragliding at Bir Billing — India’s paragliding capital',
      'Tibetan monasteries, Norbulingka Institute & Dharamkot cafes',
      'High-speed Wi-Fi boutique stays ideal for remote workers',
    ],
    inclusions: [
      '2 Nights in McLeodGanj/Dharamkot + 2 Nights in Bir',
      'Daily breakfast & dinner',
      'Private cab transfers between Dharamshala and Bir',
    ],
    exclusions: [
      'Paragliding flight & GoPro video charges (₹2,500–₹3,000 approx.)',
      'Volvo/train tickets',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrive in McLeodGanj', desc: 'Check in, visit Tsuglagkhang (Dalai Lama Temple) and relax at Dharamkot cafes.' },
      { day: 'Day 2', title: 'Bhagsu, St. John’s Church & HPCA Stadium', desc: 'Explore Bhagsu Falls, Naddi viewpoint, and the iconic Dharamshala Cricket Stadium.' },
      { day: 'Day 3', title: 'Drive to Bir & Monastery Trail', desc: 'Head to Bir, visit Chokling Monastery and watch sunset at the landing site.' },
      { day: 'Day 4', title: 'Billing Take-Off & Cafe Hopping', desc: 'Optional morning paragliding flight from Billing (2,400m) and Tibetan pottery workshop.' },
      { day: 'Day 5', title: 'Departure', desc: 'Morning tea in Bir and transfer to Pathankot / Chandigarh.' },
    ],
  },
  {
    id: 'auli-chopta-snow-trek',
    title: 'Auli Snow Slopes & Chopta Tungnath',
    state: 'Uttarakhand',
    destination: 'Auli & Chopta',
    duration: '6 Days / 5 Nights',
    days: 6,
    price: 18999,
    originalPrice: 23000,
    rating: 4.9,
    reviews: 152,
    category: 'Adventure & Treks',
    badge: 'Winter Special',
    pickupCities: ['Delhi', 'Haridwar', 'Dehradun'],
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
    highlights: [
      'Asia’s longest cable car ride from Joshimath to Auli',
      'Trek to Tungnath — world’s highest Shiva temple & Chandrashila',
      'Devprayag Sangam & Deoria Tal reflection views',
      'Heated mountain cottages & experienced Garhwal trek lead',
    ],
    inclusions: [
      '5 Nights stay across Rishikesh/Srinagar, Auli & Chopta',
      'Daily breakfast & dinner',
      'Private Tempo Traveller / SUV for entire Garhwal circuit',
    ],
    exclusions: [
      'Joshimath-Auli Ropeway & ski equipment rental',
      'Forest entry fees at Chopta',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Haridwar to Pipalkoti via Devprayag', desc: 'Witness the sacred confluence of Alaknanda and Bhagirathi at Devprayag.' },
      { day: 'Day 2', title: 'Joshimath to Auli', desc: 'Take the scenic cable car or drive to Auli meadows for Nanda Devi views.' },
      { day: 'Day 3', title: 'Auli Skiing & Gorson Bugyal', desc: 'Full day in Auli snow slopes with optional Gorson Bugyal ridge hike.' },
      { day: 'Day 4', title: 'Auli to Chopta (Mini Switzerland)', desc: 'Drive through Ukhimath to the alpine meadows of Chopta.' },
      { day: 'Day 5', title: 'Tungnath & Chandrashila Summit', desc: 'Sunrise trek to Tungnath Temple and Chandrashila Peak (3,680m).' },
      { day: 'Day 6', title: 'Return to Haridwar / Rishikesh', desc: 'Descend via Rudraprayag and drop-off by evening.' },
    ],
  },
  {
    id: 'mussoorie-landour-slow',
    title: 'Mussoorie, Landour & Dhanaulti Slow Stay',
    state: 'Uttarakhand',
    destination: 'Rishikesh & Mussoorie',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 12999,
    originalPrice: 15800,
    rating: 4.8,
    reviews: 129,
    category: 'Honeymoon & Couple',
    pickupCities: ['Delhi', 'Dehradun'],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80',
    highlights: [
      'Quiet heritage cottage tucked inside Landour’s deodar forests',
      'Dhanaulti Eco Park & Surkanda Devi Temple ridge walk',
      'Private candlelight dinner & valley sunset terrace',
      'Flexible slow-paced itinerary with zero rush',
    ],
    inclusions: [
      '3 Nights in a boutique Landour/Mussoorie chalet',
      'Daily breakfast & dinner including 1 special couple dinner',
      'Private AC Sedan from Dehradun or Delhi',
    ],
    exclusions: [
      'Flights/trains to Dehradun',
      'Personal cafe orders at Landour Bakehouse / Char Dukan',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arrive in Landour', desc: 'Check into your forest-facing chalet and enjoy a quiet evening walk at Char Dukan.' },
      { day: 'Day 2', title: 'Landour Loop & Lal Tibba', desc: 'Morning bakery breakfast, Lal Tibba binoculars view, and sunset at Sister’s Bazaar.' },
      { day: 'Day 3', title: 'Dhanaulti & Kanatal Drive', desc: 'Day excursion through oak forests to Dhanaulti Eco Park and Surkanda Devi.' },
      { day: 'Day 4', title: 'Return to Dehradun / Delhi', desc: 'Slow breakfast on the terrace before departure.' },
    ],
  },
];

export const WHY_US_FEATURES = [
  {
    title: 'Himachal-Based Local Team',
    desc: 'Headquartered in Shimla & Manali, we know every pass, weather shift, and hidden valley personally.',
    icon: 'MapPin',
  },
  {
    title: 'Handpicked Mountain Stays',
    desc: 'Every hotel, homestay, and camp is personally inspected for cleanliness, heating, and valley views.',
    icon: 'Building2',
  },
  {
    title: 'Verified Hill Drivers',
    desc: 'Travel with calm, licensed mountain drivers experienced in hairpin bends and winter road conditions.',
    icon: 'Car',
  },
  {
    title: 'Transparent INR Pricing',
    desc: 'No hidden permit fees, surprise driver allowances, or last-minute surcharges on your invoice.',
    icon: 'IndianRupee',
  },
  {
    title: '100% Custom Itineraries',
    desc: 'Add extra nights in Kasol, upgrade to an Innova Crysta, or swap treks to match your group’s pace.',
    icon: 'SlidersHorizontal',
  },
  {
    title: 'Instant Booking Confirmation',
    desc: 'Reserve your dates online with instant confirmation ID and a dedicated trip coordinator.',
    icon: 'CheckCircle2',
  },
  {
    title: 'Flexible Rescheduling',
    desc: 'Free date changes up to 7 days before departure if weather or plans shift unexpectedly.',
    icon: 'CalendarCheck',
  },
  {
    title: '24/7 On-Trip Concierge',
    desc: 'Direct WhatsApp & phone support throughout your journey from pickup to safe drop-off.',
    icon: 'Headphones',
  },
  {
    title: 'Safe for Families & Solo',
    desc: 'GPS-tracked vehicles, vetted stays, and emergency oxygen support on high-altitude routes.',
    icon: 'ShieldCheck',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Aarav & Meera Sharma',
    city: 'Mumbai',
    trip: 'Manali & Atal Tunnel Escape',
    rating: 5,
    quote:
      'Our family of six travelled from Mumbai and everything from the Chandigarh Innova pickup to the heated resort in Manali was seamless. Our driver knew all the quiet viewpoints away from the crowds.',
  },
  {
    name: 'Rohan Deshmukh',
    city: 'Pune',
    trip: 'Spiti Valley & Chandratal Expedition',
    rating: 5,
    quote:
      'Spiti can be intimidating to plan, but HimPeak handled every Inner Line Permit, homestay, and acclimatization stop effortlessly. Camping under the stars at Chandratal was unforgettable.',
  },
  {
    name: 'Priya Nair',
    city: 'Bengaluru',
    trip: 'Rishikesh & Mussoorie Bliss',
    rating: 5,
    quote:
      'We wanted a mix of adventure in Rishikesh and slow mornings in Landour. They customized the exact cafes and riverside stay we asked for, with zero hidden charges.',
  },
  {
    name: 'Vikramjit Singh',
    city: 'New Delhi',
    trip: 'Nainital & Jim Corbett Wildlife',
    rating: 5,
    quote:
      'Booked for my parents’ anniversary. The Nainital lake-view room and the early morning Corbett Gypsy safari were arranged down to the minute. Truly reliable local experts.',
  },
];

export const FAQS = [
  {
    q: 'What is the best time to visit Himachal Pradesh and Uttarakhand?',
    a: 'Both states are year-round destinations depending on what you seek. March to June offers pleasant 15°C–25°C weather ideal for families. July–August is lush green (best for Valley of Flowers and quiet stays). October–November brings crisp clear skies, while December–February is peak snow season for Manali, Shimla, Auli, and Chopta.',
  },
  {
    q: 'Where do pickups start for these tour packages?',
    a: 'Most packages include convenient pickups from New Delhi (airport/railway station), Chandigarh, Dehradun, or Haridwar. We also arrange overnight Volvo bus tickets from Delhi/Chandigarh to Manali, Shimla, Dharamshala, or Kasol if you prefer.',
  },
  {
    q: 'Can I customize a package for my family or corporate group?',
    a: 'Yes! Every itinerary on HimPeak can be tailored. You can adjust trip duration, upgrade between Standard, Deluxe, or Luxury boutique stays, or choose between Sedan, Innova Crysta, and 12/17-seater Tempo Travellers.',
  },
  {
    q: 'Are permits for Rohtang Pass, Atal Tunnel, or Spiti Valley included?',
    a: 'Yes, all required Himachal and Uttarakhand state entry taxes, green taxes, Atal Tunnel/Sissu charges, and Inner Line Permits for Spiti Valley are included in our package quotes.',
  },
  {
    q: 'What is your reservation & cancellation policy?',
    a: 'You can reserve any package with a 25% booking advance and pay the rest before trip start. Free rescheduling is available up to 7 days prior, and 100% refund is provided if cancelled 14+ days before departure.',
  },
];
