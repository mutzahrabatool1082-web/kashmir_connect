import banjosaLakeImg from '../assets/images/banjosa-lake.jpg'
import hillsideCottageImg from '../assets/images/hillside-cottage.jpg'
import heroValleyImg from '../assets/images/hero-valley.jpg'
import riversideResortImg from '../assets/images/riverside-resort.jpg'

export const HOTELS = [
  {
    id: 'neelum-emerald-resort',
    name: 'Neelum Emerald Riverside Resort',
    district: 'Neelum Valley',
    location: 'Keran, Neelum Valley',
    type: 'Resort',
    rating: 4.8,
    reviews: 124,
    pricePerNight: 14500,
    image: riversideResortImg,
    summary:
      'Stone-and-timber suites with manicured green lawns opening directly onto the Neelum River.',
    description:
      'Set beside the turquoise waters of Keran, this eco-friendly resort pairs handcrafted cedar balconies with lush garden seating, local Kashmiri breakfast, and guided valley walks.',
    amenities: ['River View', 'Garden Lawn', 'Wi-Fi', 'Breakfast Included'],
  },
  {
    id: 'banjosa-pine-cottages',
    name: 'Banjosa Pine Ridge Cottages',
    district: 'Poonch',
    location: 'Banjosa Lake, Rawalakot',
    type: 'Cottage',
    rating: 4.7,
    reviews: 96,
    pricePerNight: 11500,
    image: hillsideCottageImg,
    summary:
      'Whitewashed hillside cottages with wooden decks overlooking pine forests and Banjosa Lake.',
    description:
      'A peaceful family retreat just minutes from Banjosa Lake. Enjoy sunlit timber decks, blooming summer flowerbeds, and cool evening walks beneath tall deodar trees.',
    amenities: ['Lake Access', 'Private Deck', 'Parking', 'Family Suites'],
  },
  {
    id: 'sharda-green-haven',
    name: 'Sharda Green Haven Lodge',
    district: 'Neelum Valley',
    location: 'Sharda, Neelum Valley',
    type: 'Guesthouse',
    rating: 4.6,
    reviews: 78,
    pricePerNight: 8500,
    image: heroValleyImg,
    summary:
      'Warm hillside guesthouse near Sharda Peeth with valley views and organic local meals.',
    description:
      'Ideal for hikers and cultural explorers, Sharda Green Haven offers clean, bright rooms, home-cooked Kashmiri trout and tea, and easy access to Kel and Arang Kel transport.',
    amenities: ['Valley View', 'Local Dining', 'Tour Desk', 'Wi-Fi'],
  },
  {
    id: 'muzaffarabad-valley-inn',
    name: 'Pearl Valley Boutique Hotel',
    district: 'Muzaffarabad',
    location: 'Upper Chattar, Muzaffarabad',
    type: 'Hotel',
    rating: 4.7,
    reviews: 142,
    pricePerNight: 12800,
    image: riversideResortImg,
    summary:
      'Modern green-terrace hotel in Muzaffarabad serving as a comfortable gateway to Pir Chinasi and Neelum.',
    description:
      'Featuring crisp white interiors, landscaped courtyard gardens, and swift access to Pir Chinasi ridge roads, Pearl Valley Boutique Hotel blends city convenience with mountain calm.',
    amenities: ['24/7 Front Desk', 'Garden Terrace', 'Wi-Fi', 'Airport Transfer'],
  },
  {
    id: 'tolipir-meadow-retreat',
    name: 'Toli Pir Meadow Retreat',
    district: 'Bagh',
    location: 'Bagh – Toli Pir Road',
    type: 'Cottage',
    rating: 4.5,
    reviews: 64,
    pricePerNight: 9500,
    image: hillsideCottageImg,
    summary:
      'Breezy hillside timber cabins surrounded by green pastures on the route to Toli Pir.',
    description:
      'Wake up to emerald ridge views and fresh pine air. Built with sustainable timber and open verandas, this retreat is perfect for summer photography and nature lovers.',
    amenities: ['Mountain Breeze', 'Bonfire Lawn', 'Parking', 'Breakfast Included'],
  },
  {
    id: 'leepa-orchard-stay',
    name: 'Leepa Walnut Orchard Stay',
    district: 'Hattian Bala',
    location: 'Reshian – Leepa Valley',
    type: 'Guesthouse',
    rating: 4.8,
    reviews: 51,
    pricePerNight: 7800,
    image: banjosaLakeImg,
    summary:
      'Quiet traditional-inspired guesthouse tucked beside green terraced fields and walnut trees.',
    description:
      'Experience authentic Azad Kashmir hospitality in the heart of Leepa Valley, surrounded by terraced rice paddies, fruit orchards, and crystal mountain streams.',
    amenities: ['Orchard Garden', 'Organic Tea', 'Guided Hikes', 'Parking'],
  },
]
