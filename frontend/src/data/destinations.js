import arangKelImg from '../assets/images/arang-kel.jpg'
import banjosaLakeImg from '../assets/images/banjosa-lake.jpg'
import greenLakeMeadowImg from '../assets/images/green-lake-meadow.jpg'
import heroValleyImg from '../assets/images/hero-valley.jpg'
import hillsideCottageImg from '../assets/images/hillside-cottage.jpg'
import riversideResortImg from '../assets/images/riverside-resort.jpg'

export const DESTINATIONS = [
  {
    id: 'arang-kel',
    name: 'Arang Kel',
    district: 'Neelum Valley',
    category: 'Valleys',
    elevation: '2,550 m',
    bestSeason: 'May – September',
    image: arangKelImg,
    shortDescription:
      'A lush emerald hilltop village perched above Kel, framed by dense pine forests and wooden cottages.',
    fullDescription:
      'Known as the Pearl of Neelum Valley, Arang Kel welcomes visitors in summer with rolling green meadows, wildflowers, traditional timber huts, and panoramic forest trails reachable via chairlift and a scenic pine-lined walk.',
    highlights: ['Green Meadows', 'Pine Forest Trail', 'Cable Chairlift'],
    coords: { x: 430, y: 105 },
  },
  {
    id: 'banjosa-lake',
    name: 'Banjosa Lake',
    district: 'Poonch',
    category: 'Lakes',
    elevation: '1,981 m',
    bestSeason: 'April – October',
    image: banjosaLakeImg,
    shortDescription:
      'A tranquil emerald-green forest lake near Rawalakot surrounded by tall pine trees and lakeside walkways.',
    fullDescription:
      'Set in a cool pine-scented basin just outside Rawalakot, Banjosa Lake offers calm reflective waters, wooden boats, shaded picnic lawns, and easy road access ideal for families and weekend nature escapes.',
    highlights: ['Boating', 'Pine Woods', 'Family Friendly'],
    coords: { x: 255, y: 422 },
  },
  {
    id: 'ratti-gali',
    name: 'Ratti Gali Summer Lake',
    district: 'Neelum Valley',
    category: 'Lakes',
    elevation: '3,680 m',
    bestSeason: 'July – September',
    image: greenLakeMeadowImg,
    shortDescription:
      'Crystal-clear turquoise waters ringed by vibrant green summer meadows and alpine wildflowers.',
    fullDescription:
      'Reached from Dowarian through green pasturelands, Ratti Gali shines during peak summer when grassy slopes bloom with yellow and violet wildflowers around the shimmering glacial-fed lake.',
    highlights: ['Wildflower Meadows', 'Turquoise Lake', 'Jeep Track'],
    coords: { x: 355, y: 122 },
  },
  {
    id: 'keran-valley',
    name: 'Keran & Upper Neelum',
    district: 'Neelum Valley',
    category: 'Valleys',
    elevation: '1,524 m',
    bestSeason: 'April – October',
    image: heroValleyImg,
    shortDescription:
      'Breezy riverside terraces along the clear turquoise Neelum River with terraced green fields and orchards.',
    fullDescription:
      'Keran sits right beside the winding Neelum River, offering peaceful riverside benches, green terraced hillsides, fruit orchards, and crisp mountain air throughout the warmer months.',
    highlights: ['Neelum Riverbank', 'Orchards', 'Riverside Walks'],
    coords: { x: 295, y: 168 },
  },
  {
    id: 'pir-chinasi',
    name: 'Pir Chinasi',
    district: 'Muzaffarabad',
    category: 'Forest Ridges',
    elevation: '2,900 m',
    bestSeason: 'April – October',
    image: hillsideCottageImg,
    shortDescription:
      'Sweeping green mountain ridge overlooking Muzaffarabad city, river confluences, and forested valleys.',
    fullDescription:
      'Just an hour’s drive above Muzaffarabad, Pir Chinasi rewards travelers with uninterrupted green ridgelines, cool summer breezes, and sweeping golden-hour vistas across the Jhelum and Neelum valleys.',
    highlights: ['Panoramic Ridge', 'Golden Sunset', '1 Hr from City'],
    coords: { x: 210, y: 205 },
  },
  {
    id: 'toli-pir',
    name: 'Toli Pir Meadow',
    district: 'Bagh',
    category: 'Forest Ridges',
    elevation: '2,680 m',
    bestSeason: 'May – September',
    image: arangKelImg,
    shortDescription:
      'High-altitude grassy hilltop overlooking three green valleys near Rawalakot and Bagh.',
    fullDescription:
      'Toli Pir is celebrated for its open velvet-green lawns, cool summer clouds drifting past pine ridges, and 360-degree views connecting Poonch and Bagh districts.',
    highlights: ['360° Green Views', 'Summer Breeze', 'Hilltop Lawns'],
    coords: { x: 270, y: 342 },
  },
  {
    id: 'leepa-valley',
    name: 'Leepa Valley',
    district: 'Hattian Bala',
    category: 'Valleys',
    elevation: '1,920 m',
    bestSeason: 'May – October',
    image: heroValleyImg,
    shortDescription:
      'Lush terraced rice fields, walnut groves, and traditional Kashmiri wooden homes in a serene green valley.',
    fullDescription:
      'Often called one of the greenest valleys in Azad Kashmir, Leepa charms visitors with emerald terraced crops, cherry and walnut trees, clear mountain streams, and quiet hospitality.',
    highlights: ['Terraced Fields', 'Walnut Orchards', 'Wooden Architecture'],
    coords: { x: 325, y: 262 },
  },
  {
    id: 'sharda-heritage',
    name: 'Sharda & Sharda Peeth',
    district: 'Neelum Valley',
    category: 'Heritage',
    elevation: '1,981 m',
    bestSeason: 'May – October',
    image: riversideResortImg,
    shortDescription:
      'Historic stone heritage ruins beside the emerald confluence of the Neelum and Surgan streams.',
    fullDescription:
      'Surrounded by verdant pine slopes, Sharda combines ancient sandstone heritage ruins with lush riverbanks, suspension footbridges, and relaxed summer camping meadows.',
    highlights: ['Ancient Heritage', 'River Confluence', 'Pine Backdrop'],
    coords: { x: 392, y: 145 },
  },
]
