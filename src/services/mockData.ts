import type { TravelPlan, PlanGenerationParams } from '../types';


// KYOTO MOCK PLAN
const KyotoPlan: TravelPlan = {
  destinationName: 'Kyoto',
  country: 'Japan',
  tagline: 'Eternal Capital of Zen & Blossoms',
  summary: 'Immerse yourself in Japan’s cultural heart. Kyoto preserves the essence of imperial Japan, with thousands of classical Buddhist temples, gardens, imperial palaces, Shinto shrines, and traditional wooden machiya houses. Experience the quiet majesty of Zen stone gardens, the elegance of the tea ceremony, and the legendary culinary heritage of Gion.',
  imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
  accessibilitySummary: 'While Kyoto has made strides in accessibility, its historical temples often feature steep gravel pathways, steps, and narrow wooden entrances. Barrier-free routes are marked for major shrines, and accessible taxi services (Universal Design Taxis) are widely available. Major train stations are fully accessible.',
  budgetBreakdown: {
    totalEstimatedCost: '¥185,000',
    accommodation: '¥95,000 (Machiya Townhouse)',
    food: '¥45,000 (Kaiseki & Street Markets)',
    transport: '¥15,000 (JR Passes & Taxis)',
    activities: '¥30,000 (Tea Ceremonies & Temple Fees)',
    currency: 'JPY'
  },
  attractions: [
    {
      id: 'kyoto-att-1',
      name: 'Fushimi Inari-Taisha Shrine',
      type: 'Religious Site',
      isHiddenGem: false,
      description: 'The head shrine of the god Inari, famous for its mesmerizing path of over 10,000 vibrant vermilion Torii gates winding up the sacred Mount Inari.',
      whyVisit: 'Walk through the endless tunnels of Torii gates, guarding ancient stone fox statues. The morning mist makes this an ethereal, meditative experience.',
      cost: 'Free Entry',
      accessibility: 'Steep inclines and stone steps. The lower loop is wheelchair accessible with assistance, but the mountain path is not.',
      openingHours: 'Open 24 Hours',
      location: 'Fushimi Ward, Kyoto',
      lat: 34.9671,
      lng: 135.7727,
      imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'kyoto-att-2',
      name: 'Kinkaku-ji (The Golden Pavilion)',
      type: 'Historical Site',
      isHiddenGem: false,
      description: 'A breathtaking Zen Buddhist temple whose top two floors are completely covered in pure gold leaf, reflecting gloriously over the Kyoko-chi (Mirror Pond).',
      whyVisit: 'Behold one of the most iconic images of Japan, combining Muromachi period architecture with classic Japanese stroll-garden design.',
      cost: '¥500',
      accessibility: 'Accessible gravel path around the Mirror Pond. Accessible restrooms available on-site.',
      openingHours: '9:00 AM - 5:00 PM',
      location: 'Kita Ward, Kyoto',
      lat: 35.0394,
      lng: 135.7292,
      imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'kyoto-att-3',
      name: 'Gio-ji Temple & Moss Garden',
      type: 'Hidden Gem',
      isHiddenGem: true,
      description: 'A secluded Zen temple nestled in the forest of Arashiyama, renowned for its lush green moss carpet shaded by tall maple and bamboo trees.',
      whyVisit: 'Find deep tranquility away from the tourist crowds. The way sunlight filters through the bamboo leaves onto the velvety green moss is poetic.',
      cost: '¥300',
      accessibility: 'Narrow dirt pathways with some tree roots. Limited accessibility for manual wheelchairs.',
      openingHours: '9:00 AM - 5:00 PM',
      location: 'Arashiyama, Ukyo Ward',
      lat: 35.0215,
      lng: 135.6685,
      imageUrl: 'https://images.unsplash.com/photo-1542044896530-05d85be9b11a?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'kyoto-att-4',
      name: 'Nishiki Market (Kyoto Kitchen)',
      type: 'Market',
      isHiddenGem: false,
      description: 'A narrow, five-block shopping street lined by more than a hundred lively stalls selling fresh seafood, cookware, Kyoto delicacies, and street food.',
      whyVisit: 'Savor traditional snacks like octopus skewers, sweet tamagoyaki (rolled omelets), and matcha-infused desserts.',
      cost: 'Free Entry (Pay per item)',
      accessibility: 'Flat, paved indoor street. Can get extremely crowded, making navigation difficult during peak hours.',
      openingHours: '10:00 AM - 6:00 PM',
      location: 'Nakagyo Ward, Kyoto',
      lat: 35.0050,
      lng: 135.7649,
      imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=600&auto=format&fit=crop'
    }
  ],
  heritageTimeline: [
    {
      era: 'Heian Period (794–1185)',
      dynasty: 'Emperor Kanmu',
      historicalSignificance: 'Kyoto was founded as Heian-kyo (Capital of Peace and Tranquility). It became the center of the imperial court, giving birth to classical Japanese culture, including the Hiragana script and Murasaki Shikibu’s masterpiece, The Tale of Genji.',
      architectureStyle: 'Shinden-zukuri (palace architecture characterized by symmetrical wooden halls connected by corridors around a central garden).',
      conservationNotes: 'Preserved original city grids and historical archives are guarded closely by municipal protection laws.',
      isUnesco: true,
      unescoDetails: 'Recognized under the Historic Monuments of Ancient Kyoto.'
    },
    {
      era: 'Muromachi Period (1336–1573)',
      dynasty: 'Ashikaga Shogunate',
      historicalSignificance: 'The Shogun Ashikaga Yoshimitsu established his court in Kyoto. This era saw a cultural renaissance, introducing Zen Buddhism aesthetics, Noh drama, ink painting, and the formal Japanese Tea Ceremony (Chado).',
      architectureStyle: 'Zen temple design, Shoin-zukuri (residential architecture with tatami mats, sliding paper doors, and decorative alcoves).',
      conservationNotes: 'Kinkaku-ji and Ginkaku-ji stand as prime representatives of this era’s architecture.',
      isUnesco: true,
      unescoDetails: 'Included in the UNESCO registry.'
    }
  ],
  artisanSpotlight: {
    traditionName: 'Kyo-Yuzen Dyeing & Nishijin Silk Weaving',
    description: 'Nishijin is Kyoto’s legendary weaving district, producing beautiful textiles for kimonos for over a thousand years. Kyo-Yuzen is a delicate resist-dyeing method using paste to paint detailed, fluid natural designs onto silk fabric.',
    artisanLocation: 'Nishijin District, Kamigyo Ward',
    craftTraditions: ['Handloom silk weaving', 'Paste-resist silk painting', 'Yuzen kimono tailoring'],
    museumLinks: [
      { name: 'Nishijin Textile Center', url: 'https://nishijin.or.jp/eng/' },
      { name: 'Kyoto Museum of Crafts and Design', url: 'https://kacf.jp/eng/' }
    ]
  },
  experiences: [
    {
      id: 'kyoto-exp-1',
      name: 'Kaiseki Dining in Gion',
      category: 'Street Food',
      description: 'A multi-course, seasonally curated traditional Japanese dinner. Every dish is a work of art, selected to reflect the current micro-season.',
      duration: '2.5 Hours',
      cost: '¥15,000 - ¥30,000',
      tip: 'Book 3-4 months in advance. Wear clean socks as you will be dining on traditional tatami floors.'
    },
    {
      id: 'kyoto-exp-2',
      name: 'Zen Meditation at Ryosen-an',
      category: 'Workshop',
      description: 'Learn the principles of Zazen (seated meditation) from an English-speaking Zen monk inside an authentic 14th-century sub-temple.',
      duration: '1.5 Hours',
      cost: '¥3,500',
      tip: 'Dress in loose, comfortable clothing. Arrive 15 minutes early to walk the stone garden beforehand.'
    }
  ],
  events: [
    {
      id: 'kyoto-evt-1',
      name: 'Gion Matsuri Festival',
      season: 'Summer',
      date: 'July 1 - July 31',
      location: 'Downtown Kyoto & Yasaka Shrine',
      accessibility: 'Highly crowded streets. Viewing stands have designated wheelchair areas but require booking.',
      entryFee: 'Free (Reserved seats cost ¥3,180)',
      duration: 'All Month (Grand parade on July 17 & 24)',
      description: 'Japan’s most famous festival, dates back to 869. Massive float parades (Yamaboko) decorated with exquisite tapestries are pulled through the city streets.'
    }
  ],
  itinerary: [
    {
      dayNumber: 1,
      theme: 'The Gilded Temples and Bamboo Forests',
      estimatedDailyCost: '¥8,500',
      activities: [
        {
          time: '09:00 AM',
          activityName: 'Arashiyama Bamboo Grove Walk',
          description: 'Stroll through the towering stalks of bamboo that rustle softly in the morning wind.',
          duration: '1.5 Hours',
          cost: 'Free',
          transport: 'JR San-in Line to Saga-Arashiyama Station',
          walkingDistance: '1.2 km',
          lat: 35.0156,
          lng: 135.6715
        },
        {
          time: '11:30 AM',
          activityName: 'Visit Gio-ji Moss Temple',
          description: 'A peaceful, moss-laden sanctuary with green maple branches framing historical wooden structures.',
          duration: '1 Hour',
          cost: '¥300',
          transport: 'Walking (15 minutes from Bamboo Grove)',
          walkingDistance: '800 m',
          lat: 35.0215,
          lng: 135.6685
        },
        {
          time: '01:30 PM',
          activityName: 'Lunch at Nishiki Market',
          description: 'Feast on localized street snacks: grilled skewers, matcha soft-serves, and dashi omelets.',
          duration: '2 Hours',
          cost: '¥2,500',
          transport: 'Hankyu Kyoto Line to Karasuma Station',
          walkingDistance: '0.5 km',
          lat: 35.0050,
          lng: 135.7649
        },
        {
          time: '04:00 PM',
          activityName: 'Golden Pavilion (Kinkaku-ji)',
          description: 'Witness the afternoon sun illuminating the gold-plated walls of Kyoto’s most iconic temple.',
          duration: '1.5 Hours',
          cost: '¥500',
          transport: 'Kyoto City Bus 205',
          walkingDistance: '600 m',
          lat: 35.0394,
          lng: 135.7292
        }
      ]
    },
    {
      dayNumber: 2,
      theme: 'Spirits and Geishas of Kyoto',
      estimatedDailyCost: '¥18,000',
      activities: [
        {
          time: '08:00 AM',
          activityName: 'Fushimi Inari Torii Gate Hike',
          description: 'Hike the early-morning quiet paths of Mount Inari underneath thousands of brilliant orange Torii gates.',
          duration: '2.5 Hours',
          cost: 'Free',
          transport: 'Keihan Main Line to Fushimi-Inari Station',
          walkingDistance: '3.5 km',
          lat: 34.9671,
          lng: 135.7727
        },
        {
          time: '12:00 PM',
          activityName: 'Sanjusangendo Temple',
          description: 'Visit the long wooden hall housing 1,001 life-sized golden statues of Kannon, the Goddess of Mercy.',
          duration: '1.5 Hours',
          cost: '¥600',
          transport: 'Keihan Line to Shichijo Station',
          walkingDistance: '0.4 km',
          lat: 34.9878,
          lng: 135.7718
        },
        {
          time: '03:00 PM',
          activityName: 'Kiyomizu-dera & Higashiyama Streets',
          description: 'Stand on the wooden stage of Kiyomizu-dera overlooking the forest, then wander down the historic Sannenzaka steps.',
          duration: '3 Hours',
          cost: '¥400',
          transport: 'Kyoto City Bus 206',
          walkingDistance: '2.0 km',
          lat: 34.9948,
          lng: 135.7850
        },
        {
          time: '07:00 PM',
          activityName: 'Gion Kaiseki Feast',
          description: 'Conclude the day with an exquisite, multi-course Kaiseki dinner inside a traditional tea house.',
          duration: '2.5 Hours',
          cost: '¥14,500',
          transport: 'Walking (10 minutes from Higashiyama)',
          walkingDistance: '0.8 km',
          lat: 35.0037,
          lng: 135.7782
        }
      ]
    }
  ],
  travelStory: {
    history: {
      title: 'The City of Ten Thousand Temples',
      narrative: 'For over a millennium, Kyoto was the center of Japanese civilization. Founded in 794 by Emperor Kanmu as Heian-kyo, meaning the Capital of Peace and Tranquility, the city layout was carefully aligned with traditional Chinese geomancy. While empires rose and fell, and military rulers (Shoguns) moved the administrative power centers to Kamakura and eventually Tokyo, Kyoto remained the spiritual heart where the divine Emperor resided, refining arts, religions, and gardens.'
    },
    culture: {
      title: 'The Flowing World of Geiko and Tea',
      narrative: 'Kyoto’s culture is defined by its deep appreciation for transient beauty—mono no aware. This is experienced in the silence of a Zen rock garden, designed for quiet contemplation, and in the rigorous choreography of the Japanese tea ceremony (Chado), which celebrates single moments of connection. In Gion’s wooden machiya townhouses, Geiko and Maiko (apprentice geishas) still study traditional dance, shamisen music, and hospitality, preserving an ancient heritage of refined entertainment.'
    },
    legends: {
      title: 'The Fire of the Golden Pavilion',
      narrative: 'Kinkaku-ji, the Golden Pavilion, was built by Shogun Ashikaga Yoshimitsu in 1397 as a retirement villa. In 1950, a young, mentally unstable novice monk set fire to the structure, burning it to the ground. The tragedy shocked the nation and inspired Yukio Mishima’s classic novel, The Temple of the Golden Pavilion, which explores the relationship between beauty and destruction. Reconstructed in 1955, the temple remains a shiny emblem of resilience.'
    },
    architecture: {
      title: 'Wood without Nails: The Craft of Miyadaiku',
      narrative: 'Unlike modern concrete grids, Kyoto’s historic temples, like Kiyomizu-dera, were assembled by Miyadaiku (shrine carpenters) using complex wooden joints (Kigumi) without a single iron nail. This flexible interlocking design allows ancient pagodas and halls to sway during severe earthquakes, absorbing seismic waves instead of fracturing, and explaining why Kyoto’s architectural wonders have survived centuries.'
    },
    foodStories: {
      title: 'Kaiseki: The Season on a Ceramic Plate',
      narrative: 'Kyoto cuisine (Kyo-ryori) is characterized by delicate seasonings that draw out the natural flavors of high-quality local ingredients. Kaiseki dining evolved from the simple vegetarian meals served during tea ceremonies into an elaborate, multi-course feast. Each course—from raw sashimi to grilled fish and simmered vegetables—is selected to reflect the current week, accented with edible maple leaves, cherry blossoms, or chestnuts.'
    },
    traditionalLife: {
      title: 'Life in the Machiya Townhouses',
      narrative: 'Historically, Kyoto merchants lived in Machiya—long wooden townhouses with narrow street fronts and deep interiors, nicknamed "eel bedrooms." The houses featured sliding screen partitions to allow breeze during the humid Kyoto summers and small interior courtyard gardens (Tsuboniwa) that connected the residents with the changing seasons and weather.'
    },
    folklore: {
      title: 'The Messenger Foxes of Inari',
      narrative: 'Fushimi Inari-Taisha is dedicated to Inari, the Shinto god of rice and business prosperity. In Shinto belief, foxes (kitsune) are the messengers of the gods. The stone foxes throughout the shrine carry keys to rice granaries in their mouths, and visitors leave offerings of abura-age (fried tofu) to win their favor and invite good fortune.'
    },
    importantPersonalities: {
      title: 'Sen no Rikyu: Father of Modern Tea',
      narrative: 'Sen no Rikyu (1522–1591) is the historical figure who revolutionized the Japanese Tea Ceremony. He championed wabi-sabi—the beauty of imperfection and simplicity—over the extravagant, gold-plated ceremonies favored by samurai lords. His influence shaped the minimalist aesthetic of Japanese interior design, ceramic cups, and gardens that Kyoto is known for today.'
    }
  }
};

// PARIS MOCK PLAN
const ParisPlan: TravelPlan = {
  destinationName: 'Paris',
  country: 'France',
  tagline: 'The City of Light, Art & Grand Boulevards',
  summary: 'Indulge in a sensory journey through Paris. Known globally as a center for art, fashion, gastronomy, and cultural heritage, Paris is defined by its 19th-century Haussmann cityscape, intersecting boulevards, and the meandering Seine. From the Gothic majesty of Notre-Dame to the bohemian hills of Montmartre, Paris offers an unmatched luxury and romantic legacy.',
  imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop',
  accessibilitySummary: 'Paris is actively modernizing its ancient infrastructure. While the Paris Metro has limited step-free access (mostly lines 14 and new extensions), the city bus network is 100% wheelchair accessible. Sidewalk curb cuts are present across major tourist sites, and museums offer ramp access and tactile tours.',
  budgetBreakdown: {
    totalEstimatedCost: '€1,450',
    accommodation: '€780 (Boutique Hotel in Marais)',
    food: '€390 (Bistros & Michelin Lunches)',
    transport: '€80 (Metro & Seine Taxis)',
    activities: '€200 (Louvre & Palais Garnier Tours)',
    currency: 'EUR'
  },
  attractions: [
    {
      id: 'paris-att-1',
      name: 'Eiffel Tower',
      type: 'Modern Landmark',
      isHiddenGem: false,
      description: 'The global icon of France, built by Gustave Eiffel for the 1889 World’s Fair, standing 330 meters tall near the Seine.',
      whyVisit: 'Ascend to the summit for panoramic views of the city. Watching the gold lights sparkle on the hour after sunset is an unforgettable Parisian ritual.',
      cost: '€28.30 (Summit elevator)',
      accessibility: 'Wheelchair access available up to the second floor via elevators. Summit is not accessible to wheelchair users for safety reasons.',
      openingHours: '9:30 AM - Midnight',
      location: 'Champ de Mars, 7th Arr.',
      lat: 48.8584,
      lng: 2.2945,
      imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'paris-att-2',
      name: 'Musée de l’Orangerie',
      type: 'Art Gallery',
      isHiddenGem: false,
      description: 'An art gallery of Impressionist and Post-Impressionist paintings, famous for housing Claude Monet’s colossal Water Lilies (Nymphéas) murals.',
      whyVisit: 'Sit in the custom oval rooms designed by Monet himself to experience the light and water reflections of his Giverny gardens in complete silence.',
      cost: '€12.50',
      accessibility: 'Fully wheelchair accessible with ramps, elevators, and accessible restrooms. Wheelchairs available for loan.',
      openingHours: '9:00 AM - 6:00 PM (Closed Tuesdays)',
      location: 'Jardin des Tuileries, 1st Arr.',
      lat: 48.8638,
      lng: 2.3226,
      imageUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'paris-att-3',
      name: 'Musée de la Chasse et de la Nature',
      type: 'Hidden Gem',
      isHiddenGem: true,
      description: 'A highly unusual private museum housed in two luxury Baroque mansions, exploring the relationship between humans and wild animals.',
      whyVisit: 'Wander through cabinets of curiosities, taxidermy rooms set amidst antique firearms, and stunning contemporary art installations.',
      cost: '€10.00',
      accessibility: 'Ramps and elevator connect most galleries. Restrooms are fully accessible.',
      openingHours: '11:00 AM - 6:00 PM (Closed Mondays)',
      location: 'Le Marais, 3rd Arr.',
      lat: 48.8604,
      lng: 2.3592,
      imageUrl: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?q=80&w=600&auto=format&fit=crop'
    }
  ],
  heritageTimeline: [
    {
      era: 'Medieval Capetian Dynasty (987–1328)',
      dynasty: 'Capetian Kings',
      historicalSignificance: 'Paris was established as the grand religious and intellectual capital of Europe. Construction of Gothic cathedrals like Notre-Dame and Sainte-Chapelle began, along with the foundation of the Sorbonne University.',
      architectureStyle: 'Gothic (pointed arches, ribbed vaults, flying buttresses, and monumental rose windows).',
      conservationNotes: 'Sainte-Chapelle remains one of the finest gems of stained glass in the world.',
      isUnesco: true,
      unescoDetails: 'Seine River banks registered as a UNESCO World Heritage site.'
    },
    {
      era: 'The Second Empire & Haussmannization (1852–1870)',
      dynasty: 'Napoleon III',
      historicalSignificance: 'Baron Haussmann rebuilt Paris, clearing dense medieval slums to construct the iconic wide boulevards, public parks, uniform stone facades, and monumental squares seen today.',
      architectureStyle: 'Beaux-Arts & Haussmannian (ashlar stone facades, continuous balconies, mansard roofs, and opulent zinc finishes).',
      conservationNotes: 'Façade regulations are strictly controlled by the national heritage commission.',
      isUnesco: false
    }
  ],
  artisanSpotlight: {
    traditionName: 'Haute Couture Embroidery & Leatherworking',
    description: 'Paris is the historic birthplace of high fashion (Haute Couture). Artisans at workshops like Lesage preserve the meticulous craft of hand-guided bead embroidery, spending thousands of hours sewing sequins, crystals, and gold threads onto luxury fabrics for fashion houses.',
    artisanLocation: 'Ateliers of the Golden Triangle (8th Arr.)',
    craftTraditions: ['Lunéville crochet embroidery', 'Saddle-stitch leatherworking', 'Plumasserie (feather artistry)'],
    museumLinks: [
      { name: 'Palais Galliera (Fashion Museum)', url: 'https://www.palaisgalliera.paris.fr/en' },
      { name: 'Musée Yves Saint Laurent', url: 'https://museeyslparis.com/en' }
    ]
  },
  experiences: [
    {
      id: 'paris-exp-1',
      name: 'Perfume Making Masterclass',
      category: 'Workshop',
      description: 'Create your own bespoke fragrance in an intimate session led by a master perfumer (nose) in a historic Marais laboratory.',
      duration: '2 Hours',
      cost: '€120',
      tip: 'Avoid wearing scented lotions or drinking coffee on the day of the class to keep your senses sharp.'
    },
    {
      id: 'paris-exp-2',
      name: 'Pastry Crawl in Saint-Germain-des-Prés',
      category: 'Street Food',
      description: 'Sample award-winning croissants, chocolates, and macarons while learning about the history of pastry arts in Paris.',
      duration: '3 Hours',
      cost: '€85',
      tip: 'Do not eat breakfast beforehand. Pace yourself—there will be plenty of rich chocolate!'
    }
  ],
  events: [
    {
      id: 'paris-evt-1',
      name: 'Fête de la Musique',
      season: 'Summer',
      date: 'June 21',
      location: 'All Paris Streets & Squares',
      accessibility: 'Streets can become congested. Flat, open pavements make viewing accessible.',
      entryFee: 'Free',
      duration: '1 Day (Afternoon through late night)',
      description: 'A city-wide musical explosion. Thousands of amateur and professional musicians perform free concerts on street corners, bridges, and museum courtyards.'
    }
  ],
  itinerary: [
    {
      dayNumber: 1,
      theme: 'Masterpieces and Water Lilies',
      estimatedDailyCost: '€115',
      activities: [
        {
          time: '09:00 AM',
          activityName: 'Claude Monet’s Water Lilies at L’Orangerie',
          description: 'Begin the day in the peaceful, natural-lit galleries admiring Monet’s monumental water lily murals.',
          duration: '1.5 Hours',
          cost: '€12.50',
          transport: 'Metro Line 1 to Concorde Station',
          walkingDistance: '0.4 km',
          lat: 48.8638,
          lng: 2.3226
        },
        {
          time: '11:00 AM',
          activityName: 'Walk through Tuileries Gardens to Place de la Concorde',
          description: 'Stroll through the classic geometric gravel alleys of the Tuileries, stopping by the green fountains.',
          duration: '1 Hour',
          cost: 'Free',
          transport: 'Walking',
          walkingDistance: '1.0 km',
          lat: 48.8635,
          lng: 2.3275
        },
        {
          time: '01:00 PM',
          activityName: 'Lunch at a Classic Bistro in Saint-Germain',
          description: 'Enjoy a leisurely Parisian lunch of steak frites and escargots at a neighborhood brass bistro.',
          duration: '2 Hours',
          cost: '€45.00',
          transport: 'Walking across Pont Royal bridge',
          walkingDistance: '1.5 km',
          lat: 48.8538,
          lng: 2.3308
        },
        {
          time: '04:00 PM',
          activityName: 'Palais Garnier Opera House Tour',
          description: 'Behold the breathtaking gold gilding, velvet seats, and the Marc Chagall painted ceiling of the Opera house.',
          duration: '1.5 Hours',
          cost: '€15.00',
          transport: 'Metro Line 12 from Rue du Bac to Opéra',
          walkingDistance: '0.6 km',
          lat: 48.8719,
          lng: 2.3316
        }
      ]
    }
  ],
  travelStory: {
    history: {
      title: 'Lutetia to the Capital of Light',
      narrative: 'Paris started as a modest fishing settlement of the Parisii tribe on the Île de la Cité. Rebuilt as the Roman city Lutetia, it eventually became the royal domain of King Clovis in 508. Through the Renaissance and Enlightenment, French monarchs expanded the city, constructing grand palaces. The French Revolution of 1789 forever dismantled the feudal monarchy, transforming the royal collection into public museums like the Louvre and seeding the republican ideals of Liberty, Equality, and Fraternity.'
    },
    culture: {
      title: 'The Café Culture of Intellectuals',
      narrative: 'In the early 20th century, Paris’s Left Bank cafés—like Les Deux Magots and Café de Flore—became the open-air living rooms for international artists, writers, and philosophers. Ernest Hemingway, F. Scott Fitzgerald, Pablo Picasso, Jean-Paul Sartre, and Simone de Beauvoir would sit for hours writing and debating over cheap coffee and absinthe, creating a legacy of intellectual freedom and bohemian romance.'
    },
    legends: {
      title: 'The Phantom of the Opera',
      narrative: 'The Palais Garnier opera house features a real underground lake beneath its basement, built to contain water pressure during construction. This dark, aquatic labyrinth inspired Gaston Leroux’s gothic novel, The Phantom of the Opera. According to legend, a mysterious masked figure haunted the opera halls in the late 19th century, demanding Box 5 and causing the heavy bronze chandelier to fall during a performance.'
    },
    architecture: {
      title: 'Haussmann’s Great Transformation',
      narrative: 'In 1853, Paris was a dark, overcrowded maze of medieval alleyways vulnerable to cholera outbreaks and barricade revolutions. Emperor Napoleon III appointed Baron Georges-Eugène Haussmann to carry out a massive urban renewal. Haussmann sliced through the city to create wide, tree-lined avenues, uniform limestone facades, public parks, and a revolutionary sewage network, establishing the modern, breezy cityscape we know today.'
    },
    foodStories: {
      title: 'The Birth of the Restaurant',
      narrative: 'Prior to the late 18th century, travelers in Paris ate at communal tables in inns, with no menu choice. The modern restaurant was born in Paris when entrepreneurs started serving bouillons—restorative, nourishing meat broths—on individual tables with printed menu sheets. After the French Revolution, out-of-work royal chefs opened their own elegant dining establishments, establishing French gastronomy as a fine art.'
    },
    traditionalLife: {
      title: 'The Bouquinistes of the Seine',
      narrative: 'Stretching along both banks of the River Seine, the Bouquinistes are open-air booksellers operating out of iconic green wooden boxes clamped to the stone walls. Selling second-hand novels, vintage maps, and antique postcards since the 16th century, these vendors represent a timeless, literary stream of traditional Parisian life.'
    },
    folklore: {
      title: 'The Curse of the Tuileries Red Man',
      narrative: 'According to Parisian royal folklore, Queen Catherine de’ Medici employed an assassin named Jean the Skinner, who was murdered when he knew too many secrets. Before dying, he vowed to haunt the Tuileries Palace. Successive French rulers, including Marie Antoinette and Napoleon, reported seeing a mysterious "Red Man" appearing in the palace corridors right before major disasters, including the burning of the palace in 1871.'
    },
    importantPersonalities: {
      title: 'Baroness Coco Chanel: Redefining Style',
      narrative: 'Gabrielle "Coco" Chanel (1883–1971) was a revolutionary designer who freed women from the constraints of corsets, introducing sporty, casual chic silhouettes. Operating from her boutique on Rue Cambon, she popularized jersey knitwear, the Little Black Dress, and Chanel No. 5, cementing Paris as the global epicenter of modern fashion and luxury lifestyle.'
    }
  }
};

// ROME MOCK PLAN
const RomePlan: TravelPlan = {
  destinationName: 'Rome',
  country: 'Italy',
  tagline: 'The Eternal City of Gladiators & Baroque Domes',
  summary: 'Step into an open-air museum where three thousand years of history collide. Rome, the cradle of the Western world, displays layers of ancient ruins, Renaissance palaces, and Baroque fountains. Experience the dramatic scale of the Colosseum, the spiritual grandeur of the Vatican, and the vibrant local life of Trastevere over plates of carbonara.',
  imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1200&auto=format&fit=crop',
  accessibilitySummary: 'Rome is historic, and cobblestones (sampietrini) cover much of the old center. The Roman Forum has designated accessible pathways, and elevators are installed at the Colosseum. Vatican Museums are equipped with ramps. Tactile tiles are present at major intersections.',
  budgetBreakdown: {
    totalEstimatedCost: '€1,200',
    accommodation: '€600 (Apartment near Campo de’ Fiori)',
    food: '€350 (Trattorias & Artisan Gelato)',
    transport: '€50 (Buses & Taxis)',
    activities: '€200 (Vatican & Colosseum Skip-the-Line)',
    currency: 'EUR'
  },
  attractions: [
    {
      id: 'rome-att-1',
      name: 'The Colosseum',
      type: 'Historical Site',
      isHiddenGem: false,
      description: 'The monumental stone amphitheater built under the Flavian Emperors in 80 AD, hosting gladiatorial combats and wild beast hunts.',
      whyVisit: 'Walk the ancient arches and stand overlooking the subterranean tunnels (Hypogeum) where gladiators waited before entering the arena floor.',
      cost: '€18.00 (Standard Arena entry)',
      accessibility: 'Elevators lead to the upper tier. Flat concrete paths run around the base. Accessible restrooms are available.',
      openingHours: '9:00 AM - 7:00 PM',
      location: 'Piazza del Colosseo, Rome',
      lat: 41.8902,
      lng: 12.4922,
      imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'rome-att-2',
      name: 'The Pantheon',
      type: 'Religious Site',
      isHiddenGem: false,
      description: 'A state-of-the-art Roman temple dedicated to all gods, featuring the world’s largest unreinforced concrete dome with a central oculus opening to the sky.',
      whyVisit: 'Experience the perfect symmetry: the building’s interior height is exactly equal to its diameter (43.3m), creating a celestial sphere of light.',
      cost: '€5.00',
      accessibility: 'Flat entrance from the square. Interior floor is smooth marble, making it highly accessible.',
      openingHours: '9:00 AM - 7:00 PM',
      location: 'Piazza della Rotonda, Rome',
      lat: 41.8986,
      lng: 12.4769,
      imageUrl: 'https://images.unsplash.com/photo-1531572753726-0ff37ccb0755?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'rome-att-3',
      name: 'San Bonaventura al Palatino',
      type: 'Hidden Gem',
      isHiddenGem: true,
      description: 'A serene 17th-century monastery and church tucked away on the quiet Palatine Hill, overlooking the ruins of Rome.',
      whyVisit: 'Escape the tourist crowds. Walk the quiet pathway lined with Stations of the Cross, leading to a calm courtyard filled with wild flowers.',
      cost: 'Free Entry',
      accessibility: 'Accessible via a paved road on the hill, but features uneven historic stone paths at the entrance.',
      openingHours: '10:00 AM - 6:00 PM',
      location: 'Palatine Hill, Rome',
      lat: 41.8887,
      lng: 12.4880,
      imageUrl: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=600&auto=format&fit=crop'
    }
  ],
  heritageTimeline: [
    {
      era: 'Roman Empire (27 BC – 476 AD)',
      dynasty: 'Julio-Claudian & Flavian',
      historicalSignificance: 'Rome ruled as the center of the known world, inventing architectural concrete, aqueducts, and legal systems. Under Pax Romana, emperors built massive monuments to pacify and feed the imperial populace.',
      architectureStyle: 'Imperial Roman (arches, vaults, domes, and brick-faced concrete with marble veneers).',
      conservationNotes: 'The Colosseum, Forum, and Pantheon stand as supreme surviving structures.',
      isUnesco: true,
      unescoDetails: 'Historic Centre of Rome, the Properties of the Holy See in that City.'
    },
    {
      era: 'Baroque Renaissance (1600–1750)',
      dynasty: 'Baroque Popes (Urban VIII, Innocent X)',
      historicalSignificance: 'Popes hired master sculptors and architects like Gian Lorenzo Bernini and Francesco Borromini to transform Rome into a theatrical capital of the Counter-Reformation, filling squares with fountains and oval domes.',
      architectureStyle: 'Baroque (curving walls, dramatic lighting, rich gilding, and dynamic marble sculptures).',
      conservationNotes: 'Bernini’s fountains and churches are fully protected under global conservation charters.',
      isUnesco: true,
      unescoDetails: 'Protected UNESCO zones.'
    }
  ],
  artisanSpotlight: {
    traditionName: 'Classical Micro-Mosaic & Leathercraft',
    description: 'Roman micro-mosaic is a painstaking art form developed in the Vatican Workshops during the 18th century. Artisans melt colored glass (smalti) to pull thin threads, which are cut into tiny tiles (tesserae). Over 10,000 tesserae can be laid inside a single square inch to create detailed, brushstroke-like pictures of Roman monuments.',
    artisanLocation: 'Vatican Mosaic Studio & Via del Pellegrino',
    craftTraditions: ['Micro-mosaic casting', 'Florentine paper marbling', 'Handcrafted leather bookbinding'],
    museumLinks: [
      { name: 'Vatican Mosaic Workshop', url: 'https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/studio-del-mosaico/studio-del-mosaico.html' },
      { name: 'Palazzo Altemps (National Roman Museum)', url: 'https://museonazionaleromano.beniculturali.it/en/palazzo-altemps/' }
    ]
  },
  experiences: [
    {
      id: 'rome-exp-1',
      name: 'Pasta Making in a Trastevere Loft',
      category: 'Workshop',
      description: 'Learn the secrets of rolling fresh egg pasta and preparing classic Roman sauces (Cacio e Pepe, Amatriciana) from a local chef.',
      duration: '3 Hours',
      cost: '€75',
      tip: 'Drink plenty of local Frascati white wine served during the class—it pairs beautifully with pecorino romano!'
    },
    {
      id: 'rome-exp-2',
      name: 'Night Photography Tour of Baroque Fountains',
      category: 'Photography Spot',
      description: 'Capture the glowing waters of the Trevi Fountain, Piazza Navona, and Castel Sant’Angelo under the direction of a professional photographer.',
      duration: '2.5 Hours',
      cost: '€60',
      tip: 'Bring a lightweight tripod. The light reflection off the wet Roman cobblestones looks spectacular in long exposure.'
    }
  ],
  events: [
    {
      id: 'rome-evt-1',
      name: 'Natale di Roma (Rome’s Birthday)',
      season: 'Spring',
      date: 'April 21',
      location: 'Circus Maximus & Via dei Fori Imperiali',
      accessibility: 'Crowded dirt pathways in Circus Maximus. Designated accessible seating is placed along the parade routes.',
      entryFee: 'Free',
      duration: '3 Days (Parades and historical reenactments)',
      description: 'Celebrating the founding of Rome in 753 BC. Hundreds of historical reenactors dress in replica armor as Roman legionaries, gladiators, and vestal virgins, marching through the ancient ruins.'
    }
  ],
  itinerary: [
    {
      dayNumber: 1,
      theme: 'Ancient Foundations and Gladiators',
      estimatedDailyCost: '€65',
      activities: [
        {
          time: '08:30 AM',
          activityName: 'Colosseum Skip-the-Line Arena Tour',
          description: 'Enter the monumental stadium early to beat the crowds, exploring the gladiatorial stage and structural arches.',
          duration: '2 Hours',
          cost: '€22.00',
          transport: 'Metro Line B to Colosseo Station',
          walkingDistance: '1.0 km',
          lat: 41.8902,
          lng: 12.4922
        },
        {
          time: '11:00 AM',
          activityName: 'Walk the Roman Forum and Palatine Hill',
          description: 'Stroll the ancient basalt streets of the Roman Empire, passing ruined temples, arches, and senate chambers.',
          duration: '2 Hours',
          cost: 'Included in Colosseum ticket',
          transport: 'Walking (Adjacent to Colosseum)',
          walkingDistance: '1.8 km',
          lat: 41.8922,
          lng: 12.4862
        },
        {
          time: '01:30 PM',
          activityName: 'Lunch at a Trattoria in Campo de’ Fiori',
          description: 'Savor a plate of authentic Rigatoni alla Carbonara topped with crispy guanciale and black pepper.',
          duration: '1.5 Hours',
          cost: '€28.00',
          transport: 'Walking through Piazza Venezia',
          walkingDistance: '1.5 km',
          lat: 41.8956,
          lng: 12.4722
        },
        {
          time: '03:30 PM',
          activityName: 'Behold the Pantheon Dome',
          description: 'Enter the world’s best-preserved Roman structure and watch the shafts of light moving across the marble floor.',
          duration: '1 Hour',
          cost: '€5.00',
          transport: 'Walking (5 minutes from Campo de’ Fiori)',
          walkingDistance: '0.4 km',
          lat: 41.8986,
          lng: 12.4769
        }
      ]
    }
  ],
  travelStory: {
    history: {
      title: 'The Empire Born in Mud and Mudbrick',
      narrative: 'According to Roman myth, Rome was founded in 753 BC by Romulus, a boy raised by a she-wolf after being abandoned in the Tiber. What began as a swampy collection of shepherd huts on the Palatine Hill grew into a powerful republic, and eventually a globe-spanning empire that unified Europe, North Africa, and the Middle East. Roman engineers developed volcanic concrete, paving roads and building aqueducts that lasted for millennia, turning Rome into the political capital of the Western world.'
    },
    culture: {
      title: 'La Dolce Vita and the Art of Doing Nothing',
      narrative: 'Rome’s cultural core is captured by the Italian phrase il dolce far niente—the sweetness of doing nothing. It is the art of sitting at an outdoor café in a cobblestone square, watching the sunset glow on orange-washed buildings, and chatting with neighbors over a glass of red wine. Romolo culture is slow, deeply communal, and revolves around food, family, and public squares (piazze).'
    },
    legends: {
      title: 'The She-Wolf’s Milk',
      narrative: 'The bronze sculpture of the Capitoline She-Wolf nursing the twins Romulus and Remus is the ultimate symbol of Rome. Legend says the god Mars fathered the twins with a vestal virgin. The wicked King Amulius threw the infants into the flooded Tiber, but the river carried them safely to the foot of the Palatine Hill, where a she-wolf (Lupa) found them and kept them alive with her milk until a shepherd rescued them.'
    },
    architecture: {
      title: 'The Geometry of the Heavens',
      narrative: 'The Pantheon is an engineering masterpiece of the ancient world. Built under Emperor Hadrian in 126 AD, the temple is a perfect sphere. The concrete dome was cast using lighter volcanic pumice stone toward the top, where a 9-meter wide open circle (oculus) lets in rain and sun. The oculus serves as a cosmic sundial, casting a beam of moving sunlight that illuminates the statues of Roman emperors and gods throughout the day.'
    },
    foodStories: {
      title: 'Carbonara: The Charcoal Burners’ Feast',
      narrative: 'Roman cuisine is peasant food (cucina povera) at its finest, extracting intense flavors from simple ingredients. Carbonara—made from egg yolks, Pecorino Romano cheese, black pepper, and cured pork cheek (guanciale)—is said to have been invented by carbonari (charcoal burners) working in the Apennine forests, who needed high-energy, shelf-stable ingredients they could carry into the mountains.'
    },
    traditionalLife: {
      title: 'The Fountains of Rome: Public Water for All',
      narrative: 'Rome features over 2,500 public drinking fountains called nasoni (big noses) due to their curved metal spouts. Pouring ice-cold, fresh mountain water piped into the city via ancient aqueduct paths, these fountains have offered free, clean water to citizens and travelers alike since 1874, forming an essential element of daily life.'
    },
    folklore: {
      title: 'The Trevi Fountain Coins',
      narrative: 'Nicola Salvi’s theatrical Trevi Fountain depicts the god Oceanus emerging on a chariot of sea horses. According to Roman folklore, throwing a coin with your right hand over your left shoulder into the fountain guarantees your return to the Eternal City. Throwing a second coin invites a new romance, and a third ensures a happy marriage. Over €3,000 is collected from the fountain each night and donated to local charities.'
    },
    importantPersonalities: {
      title: 'Gian Lorenzo Bernini: Sculptor of Motion',
      narrative: 'Gian Lorenzo Bernini (1598–1680) was the artistic genius who shaped Baroque Rome. He treated marble not as cold stone, but as warm, fluid clay, sculpting dramatic action, tears, and wind-blown hair. His masterpieces—from the St. Peter’s Colonnade to the Fountain of the Four Rivers—turned Rome into a dramatic stage, making him the chief architect of the city’s golden age.'
    }
  }
};

// DYNAMIC ITINERARY BUILDER FOR GENERAL CITIES
export function generateDynamicMock(params: PlanGenerationParams): TravelPlan {
  const dest = params.destination.trim();
  const destName = dest.charAt(0).toUpperCase() + dest.slice(1);
  const dur = params.duration || 3;
  const currency = params.currency || 'USD';
  const style = params.travelStyle || 'solo';
  const budgetVal = params.budget || 'mid-range';
  const interests = params.interests.length > 0 ? params.interests : ['Food', 'History', 'Culture'];
  
  // Base details based on parameters
  let costStr = '$750';
  let accStr = 'Boutique Room';
  let foodStr = 'Local Restaurants';
  let transStr = 'Public Transit';
  let actStr = 'Guided Tours';
  
  if (budgetVal === 'budget') {
    costStr = currency === 'JPY' ? '¥45,000' : currency === 'EUR' ? '€450' : '$500';
    accStr = 'Cozy Hostel / Guesthouse';
    foodStr = 'Street Markets & Casual Diners';
  } else if (budgetVal === 'luxury') {
    costStr = currency === 'JPY' ? '¥480,000' : currency === 'EUR' ? '€3,200' : '$3,500';
    accStr = '5-Star Luxury Resort & Spa';
    foodStr = 'Michelin-starred Fine Dining';
  } else {
    costStr = currency === 'JPY' ? '¥180,000' : currency === 'EUR' ? '€1,200' : '$1,400';
  }

  // Base coordinates near a typical location or center of earth if unknown
  // We can seed coordinates using the city name string to keep it deterministic!
  let seed = 0;
  for (let i = 0; i < destName.length; i++) {
    seed += destName.charCodeAt(i);
  }
  const lat = 35 + (seed % 15) - 7.5;
  const lng = 100 + (seed % 50) - 25;

  // Generate activities based on interests
  const activityPool = [
    {
      interest: 'Food',
      name: 'Culinary Heritage Food Walk',
      desc: 'Explore the ancient flavors of the city with a local chef, tasting typical street foods, spices, and local sweets.',
      cost: 'Included in package',
      hours: '12:00 PM',
      duration: '2.5 Hours',
      walking: '1.2 km'
    },
    {
      interest: 'History',
      name: 'Grand Fortress & Ancient Ruins Guided Tour',
      desc: 'A private walkthrough of the city’s historical Citadel, exploring the architecture, underground bunkers, and royal chambers.',
      cost: 'Included in package',
      hours: '09:00 AM',
      duration: '3 Hours',
      walking: '2.0 km'
    },
    {
      interest: 'Nature',
      name: 'Scenic Garden & Panoramic Ridge Walk',
      desc: 'Walk the peaceful paths of the botanical reserve, viewing rare local flora and catching a breathtaking view of the valley below.',
      cost: 'Free Entry',
      hours: '03:30 PM',
      duration: '2 Hours',
      walking: '2.5 km'
    },
    {
      interest: 'Architecture',
      name: 'Masterpieces of local Architecture Walk',
      desc: 'Behold the facades, arches, and structures detailing the stylistic progression from the old eras to the modern skyline.',
      cost: 'Free',
      hours: '10:30 AM',
      duration: '1.5 Hours',
      walking: '1.5 km'
    },
    {
      interest: 'Photography',
      name: 'Golden Hour Viewpoint Hunt',
      desc: 'Capture the glowing skylines and shadows from the highest balcony in the historical district with tips from a local photo guide.',
      cost: 'Included in package',
      hours: '05:30 PM',
      duration: '2 Hours',
      walking: '0.8 km'
    },
    {
      interest: 'Adventure',
      name: 'Wild River Kayaking / Valley Zipline',
      desc: 'Experience the rush of riding local river currents or soaring above the jungle tree line on a high-speed zipline course.',
      cost: 'Included in package',
      hours: '09:30 AM',
      duration: '3.5 Hours',
      walking: '1.0 km'
    },
    {
      interest: 'Markets',
      name: 'Artisan Bazaar & Flea Market Bargaining',
      desc: 'Wander rows of colorful stalls packed with handcrafted rugs, clay pottery, brass lanterns, and antique collections.',
      cost: 'Free Entry',
      hours: '02:00 PM',
      duration: '2 Hours',
      walking: '1.2 km'
    },
    {
      interest: 'Culture',
      name: 'Traditional Music Performance & Tea Tasting',
      desc: 'Sit down in a historical wooden theater to listen to local folk string instruments paired with single-origin teas.',
      cost: 'Included in package',
      hours: '07:30 PM',
      duration: '2 Hours',
      walking: '0.2 km'
    }
  ];

  // Select activities matching user interests
  const selectedActivities = activityPool.filter(a => interests.includes(a.interest));
  const backupActivities = activityPool.filter(a => !interests.includes(a.interest));
  const finalPool = [...selectedActivities, ...backupActivities];

  // Assemble Attractions
  const attractionsList = finalPool.slice(0, 4).map((act, index) => {
    const isHidden = index === 2;
    
    // Choose dynamic image based on interest
    let img = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=600&auto=format&fit=crop';
    if (act.interest === 'Food') img = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop';
    else if (act.interest === 'History') img = 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=600&auto=format&fit=crop';
    else if (act.interest === 'Nature') img = 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=600&auto=format&fit=crop';
    else if (act.interest === 'Architecture') img = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop';
    else if (act.interest === 'Photography') img = 'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?q=80&w=600&auto=format&fit=crop';
    else if (act.interest === 'Adventure') img = 'https://images.unsplash.com/photo-1533240332313-0db49b439ad3?q=80&w=600&auto=format&fit=crop';
    else if (act.interest === 'Markets') img = 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=600&auto=format&fit=crop';
    else if (act.interest === 'Culture') img = 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=600&auto=format&fit=crop';

    return {
      id: `${destName.toLowerCase()}-att-${index + 1}`,
      name: `The Grand ${act.interest} ${index === 0 ? 'Sanctuary' : index === 1 ? 'Palace' : index === 2 ? 'Alcove' : 'Plaza'}`,
      type: (index === 0 ? 'Historical Site' : index === 1 ? 'Religious Site' : index === 2 ? 'Hidden Gem' : 'Market') as any,
      isHiddenGem: isHidden,
      description: `A celebrated space in ${destName} representing the pinnacle of local ${act.interest.toLowerCase()} traditions, beloved by both locals and travelers.`,
      whyVisit: `Witness authentic ${act.interest.toLowerCase()} marvels and enjoy the serene atmosphere of this historic district.`,
      cost: act.cost === 'Free' || act.cost === 'Free Entry' ? 'Free' : `${currency} 25`,
      accessibility: params.accessibility ? 'Equipped with ramps and tactile pathways.' : 'Historic stone pathways with some narrow staircases.',
      openingHours: '9:00 AM - 6:00 PM',
      location: `Old Quarter, ${destName}`,
      lat: lat + (index * 0.007) - 0.01,
      lng: lng + (index * 0.006) - 0.01,
      imageUrl: img
    };
  });


  // Assemble daily itinerary
  const dailyItinerary = [];
  for (let d = 1; d <= dur; d++) {
    const dayActs = [];
    
    // Assign 3 activities to the day
    for (let a = 0; a < 3; a++) {
      const poolIndex = ((d - 1) * 3 + a) % finalPool.length;
      const act = finalPool[poolIndex];
      
      let activityTime = '09:00 AM';
      if (a === 1) activityTime = '01:30 PM';
      if (a === 2) activityTime = '06:00 PM';

      dayActs.push({
        time: activityTime,
        activityName: `${act.name} (Day ${d})`,
        description: act.desc,
        duration: act.duration,
        cost: act.cost === 'Free' || act.cost === 'Free Entry' ? 'Free' : `${currency} 15`,
        transport: a === 0 ? 'Local Metro / Taxi' : 'Walking',
        walkingDistance: act.walking,
        lat: lat + (d * 0.01) + (a * 0.005) - 0.015,
        lng: lng + (d * 0.008) + (a * 0.004) - 0.012
      });
    }

    dailyItinerary.push({
      dayNumber: d,
      theme: `Unlocking the ${interests[(d - 1) % interests.length] || 'Heritage'} Wonders of ${destName}`,
      estimatedDailyCost: budgetVal === 'budget' ? `${currency} 40` : budgetVal === 'luxury' ? `${currency} 300` : `${currency} 120`,
      activities: dayActs
    });
  }

  // Master plan construction
  return {
    destinationName: destName,
    country: 'Discovery',
    tagline: `Journey Into the Soul of ${destName}`,
    summary: `Unlock the secrets of ${destName}, a unique destination offering a captivating fusion of ${interests.slice(0, 3).join(', ')} traditions. This tailored itinerary maximizes your ${dur}-day stay, highlighting must-see landmarks, local culinary hubs, and hidden gems customized to your travel style.`,
    imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1200&auto=format&fit=crop',
    accessibilitySummary: params.accessibility 
      ? `This journey has been optimized with accessibility. All major attractions feature ramp access, barrier-free routes, and accessible restrooms. Transit recommendations emphasize accessible taxis and low-floor city buses.`
      : `This route covers a mix of modern roads and historic cobblestone lanes. Walking paths may have stairs and uneven steps. Taxis are recommended for long distances.`,
    budgetBreakdown: {
      totalEstimatedCost: costStr,
      accommodation: `${currency} ${budgetVal === 'budget' ? '40/night' : budgetVal === 'luxury' ? '450/night' : '150/night'} (${accStr})`,
      food: `${currency} ${budgetVal === 'budget' ? '20/day' : budgetVal === 'luxury' ? '120/day' : '50/day'} (${foodStr})`,
      transport: `${currency} ${budgetVal === 'budget' ? '10/day' : budgetVal === 'luxury' ? '60/day' : '20/day'} (${transStr})`,
      activities: actStr,
      currency: currency
    },
    attractions: attractionsList,
    heritageTimeline: [
      {
        era: 'The Golden Foundation Age',
        dynasty: 'Founding Ancestors',
        historicalSignificance: `Establishment of ${destName} as an active trade and agricultural settlement, which quickly grew due to its unique geographic position and cultural exchange.`,
        architectureStyle: 'Classic timber-framed buildings and central plazas.',
        conservationNotes: 'Highly protected historic zone managed under municipal charters.',
        isUnesco: true,
        unescoDetails: `Protected under global cultural heritage initiatives.`
      },
      {
        era: 'The Age of Modern Renaissance',
        dynasty: 'Municipal Guilds',
        historicalSignificance: `A cultural and economic boom that brought theatres, parks, and wide boulevards to ${destName}, establishing it as a modern cultural beacon.`,
        architectureStyle: 'Ornate brick-and-stone facades with expansive iron arches.',
        conservationNotes: 'Maintained through strict local building guidelines.',
        isUnesco: false
      }
    ],
    artisanSpotlight: {
      traditionName: 'Local Craft Workshops & Woodwork',
      description: `Artisans in ${destName} have passed down unique pottery, wood carving, or glassblowing traditions for generations. Using locally sourced clays and materials, they craft intricate wares that embody the city's artistic soul.`,
      artisanLocation: 'Creative District, Riverside',
      craftTraditions: ['Hand-molded pottery', 'Traditional wood joinery', 'Stained-glass blowcraft'],
      museumLinks: [
        { name: 'National Museum of Folk Art', url: '#' },
        { name: 'City Design Center', url: '#' }
      ]
    },
    experiences: finalPool.slice(0, 2).map((act, index) => ({
      id: `${destName.toLowerCase()}-exp-${index + 1}`,
      name: act.name,
      category: act.interest === 'Food' ? 'Street Food' : 'Workshop',
      description: act.desc,
      duration: act.duration,
      cost: act.cost === 'Free' || act.cost === 'Free Entry' ? 'Free' : `${currency} 30`,
      tip: `Book this local session in advance. Perfect for a ${style} traveler looking for authentic experiences.`
    })),
    events: [
      {
        id: `${destName.toLowerCase()}-evt-1`,
        name: `The Annual ${destName} Cultural Carnival`,
        season: 'Year-Round',
        date: 'Varies by Season',
        location: 'Central Town Square',
        accessibility: params.accessibility ? 'Fully paved and ramp accessible.' : 'Cobblestones, standing room only.',
        entryFee: 'Free',
        duration: '3 Days',
        description: 'A spectacular showcase of traditional music, street food stalls, artisan booths, and light shows celebrating the town history.'
      }
    ],
    itinerary: dailyItinerary,
    travelStory: {
      history: {
        title: `The Saga of ${destName}`,
        narrative: `The history of ${destName} is a rich tapestry woven over centuries. Originating as a critical trading post at the crossroads of ancient routes, it absorbed diverse cultural influences, creating a unique identity. Through periods of peace, expansion, and industrial transformation, the city constantly reinvented itself, rising to become a central cultural and economic hub while protecting its historic monuments.`
      },
      culture: {
        title: 'A Melting Pot of Heritage',
        narrative: `The culture of ${destName} is defined by its deep respect for ancestors paired with a vibrant, forward-looking creative spirit. Festivals, community feasts, and local craft guilds form the backbone of daily life. Visitors will experience a welcoming, open hospitality where storytelling and shared meals are considered sacred rituals.`
      },
      legends: {
        title: 'The Whispers of the River',
        narrative: `Local folklore speaks of a protective river spirit that saved ${destName} during a severe drought in the ancient past. It is said that by leaving a small clay lamp floating on the water at twilight, travelers can make a wish for safe travels and good fortune, a custom still performed by local elders during the full moon.`
      },
      architecture: {
        title: 'Stonemasons and Modern Spire Crafts',
        narrative: `The skyline of ${destName} showcases a beautiful dialogue between the past and present. Ancient stone structures with deep arches stand adjacent to elegant modern timber frames. The local builders’ guilds developed specialized mortise-and-tenon woodworking techniques, allowing buildings to stand for centuries without warping.`
      },
      foodStories: {
        title: 'From Farm to Hearth',
        narrative: `Food in ${destName} is an expression of seasonal abundance. Traditional dishes emphasize slow-cooked grains, fresh mountain herbs, and smoke-cured meats. Recipes have been passed down orally from grandmother to grandchild, with each household adding its own secret blend of spices and oils.`
      },
      traditionalLife: {
        title: 'The Rhythm of the Morning Bazaar',
        narrative: `Every morning, the squares of ${destName} come alive with the sound of vendors setting up their stalls. Local farmers bring fresh produce, fishermen lay out the morning catch, and weavers display colorful rugs. This daily marketplace is more than just commerce; it is the social heart where gossip is exchanged and community bonds are strengthened.`
      },
      folklore: {
        title: 'The Festive Guardian of the Gate',
        narrative: `According to local myth, a carved stone lion sitting at the city gates comes alive during festivals to ward off winter winds and bad spirits. Citizens decorate the statue with garlands of seasonal flowers, and children leave small honey cakes at its paws for good luck.`
      },
      importantPersonalities: {
        title: 'The Visionary Builders',
        narrative: `The structural beauty and parks of ${destName} owe their existence to pioneering civic architects and leaders who, in the 18th century, resisted industrial pollution to establish protected green zones, clean river canals, and public libraries, crafting a habitable, luxury-class model for future generations.`
      }
    }
  };
}

// Map plans for quick lookup
const plansMap: Record<string, TravelPlan> = {
  kyoto: KyotoPlan,
  paris: ParisPlan,
  rome: RomePlan
};

export function getOfflinePlan(params: PlanGenerationParams): TravelPlan {
  const query = params.destination.toLowerCase().trim();
  if (plansMap[query]) {
    // Return a clone, adjusting days if duration is different
    const original = plansMap[query];
    const adjustedItinerary = original.itinerary.slice(0, params.duration);
    
    // Scale total cost depending on days relative to default (which is 2 for Kyoto, 1 for Paris/Rome)
    const multiplier = params.duration / original.itinerary.length;
    let baseCost = parseInt(original.budgetBreakdown.totalEstimatedCost.replace(/[^0-9]/g, ''));
    let formattedCost = original.budgetBreakdown.totalEstimatedCost;
    
    if (!isNaN(baseCost)) {
      const estimated = Math.round(baseCost * multiplier);
      if (original.budgetBreakdown.currency === 'JPY') {
        formattedCost = `¥${estimated.toLocaleString()}`;
      } else if (original.budgetBreakdown.currency === 'EUR') {
        formattedCost = `€${estimated.toLocaleString()}`;
      } else {
        formattedCost = `$${estimated.toLocaleString()}`;
      }
    }

    return {
      ...original,
      budgetBreakdown: {
        ...original.budgetBreakdown,
        totalEstimatedCost: formattedCost
      },
      itinerary: adjustedItinerary
    };
  }
  
  return generateDynamicMock(params);
}
