const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Museum = require('../models/Museum');
const Slot = require('../models/Slot');

dotenv.config({ path: require('path').join(__dirname, '..', '.env') });

const museums = [
  {
    name: 'National Museum',
    description:
      'One of the largest museums in India, established in 1949, showcasing over 200,000 artifacts covering 5,000 years of Indian history including archaeology, art, manuscripts, and cultural heritage.',
    location: 'Janpath, New Delhi, India',
    imageUrl: 'https://www.nationalmuseumindia.gov.in/uploads/photos/1575538110_6.jpg',
    ticketPrice: 20,
    openingHours: { open: '10:00', close: '18:00' },
    category: 'history',
  },
  {
    name: 'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya',
    description:
      'A premier museum in Mumbai featuring collections from ancient Indian civilizations, decorative arts, and international artifacts housed in a grand Indo-Saracenic building.',
    location: 'Fort, Mumbai, Maharashtra, India',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Dancing_Krishna_Prince_Of_Wales_Museum.jpg',
    ticketPrice: 70,
    openingHours: { open: '10:15', close: '18:00' },
    category: 'history',
  },
  {
    name: 'Albert Hall Museum',
    description:
      'The oldest museum in Rajasthan, known for its Indo-Saracenic architecture and extensive collection of paintings, carpets, ivory, metal sculptures, and decorative arts.',
    location: 'Ram Niwas Garden, Jaipur, Rajasthan, India',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Albert_Hall_%28_Jaipur_%29.jpg/960px-Albert_Hall_%28_Jaipur_%29.jpg',
    ticketPrice: 40,
    openingHours: { open: '09:00', close: '21:00' },
    category: 'art',
  },
  {
    name: 'Nehru Science Centre',
    description:
      'One of India’s largest interactive science museums featuring hands-on exhibits, science demonstrations, and galleries designed to promote scientific curiosity and innovation.',
    location: 'Worli, Mumbai, Maharashtra, India',
    imageUrl: 'https://nehrusciencecentre.gov.in/wp-content/uploads/2022/03/Brain-and-Senses-Exhibit.jpg',
    ticketPrice: 70,
    openingHours: { open: '09:30', close: '18:00' },
    category: 'science',
  },
  {
    name: 'Birla Industrial and Technological Museum',
    description:
      'India’s first science museum (est. 1959) with interactive galleries on physics, transport, communication, and space science, making it popular among students and families.',
    location: 'Gurusaday Road, Kolkata, West Bengal, India',
    imageUrl: 'https://bitm.gov.in/wp-content/uploads/2025/05/lostmain3.jpg',
    ticketPrice: 30,
    openingHours: { open: '09:30', close: '18:00' },
    category: 'science',
  },
  {
    name: 'Indira Gandhi Rashtriya Manav Sangrahalaya',
    description:
      'Also known as the National Museum of Mankind, it showcases India’s tribal cultures, human evolution, and traditional lifestyles through indoor galleries and open-air exhibits.',
    location: 'Shymala Hills, Bhopal, Madhya Pradesh, India',
    imageUrl: 'https://static.toiimg.com/thumb/msid-26209856,width-550,height-433/26209856.jpg',
    ticketPrice: 30,
    openingHours: { open: '11:00', close: '18:30' },
    category: 'cultural',
  },
  {
    name: 'Sudam Sand Art Museum',
    description:
      'A unique museum dedicated to sand art, featuring intricate sculptures and creative works by renowned sand artists along the Puri-Konark coastal area.',
    location: 'Puri-Konark Marine Drive, Puri, Odisha, India',
    imageUrl: 'https://bhubaneswartourism.in/images/v2/places-to-visit/sudam-sand-art-museum-puri-tourism-header.jpg',
    ticketPrice: 30,
    openingHours: { open: '07:00', close: '20:30' },
    category: 'art',
  },
  {
    name: 'Regional Museum of Natural History',
    description:
      'A prominent natural history museum focusing on biodiversity, conservation, and ecosystems of eastern and northeastern India, with interactive exhibits on plants, animals, and environmental balance.',
    location: 'Acharya Vihar, Bhubaneswar, Odisha, India',
    imageUrl: 'https://bhubaneswartourism.in/images/v2/places-to-visit/regional-museum-of-natural-history-bhubaneswar-tourism-header.jpg',
    ticketPrice: 0,
    openingHours: { open: '10:00', close: '18:00' },
    category: 'natural',
  },
  {
    name: 'Natural History Museum',
    description:
      'A family-friendly museum featuring taxidermy specimens, skeleton galleries, and exhibits of regional wildlife including fishes, amphibians, and mammals native to Kerala.',
    location: 'Museum Road, Thiruvananthapuram, Kerala, India',
    imageUrl: 'https://extinctmonsters.net/wp-content/uploads/2014/08/dip_london_2014.jpg',
    ticketPrice: 40,
    openingHours: { open: '10:00', close: '16:30' },
    category: 'natural',
  }
];

/**
 * Generate slots for the next 7 days for a given museum
 */
const generateSlots = (museumId) => {
  const slots = [];
  const timeSlots = [
    { start: '09:00', end: '11:00' },
    { start: '11:00', end: '13:00' },
    { start: '14:00', end: '16:00' },
    { start: '16:00', end: '18:00' },
  ];

  for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    date.setHours(0, 0, 0, 0);

    for (const ts of timeSlots) {
      slots.push({
        museum: museumId,
        date,
        startTime: ts.start,
        endTime: ts.end,
        totalCapacity: 50,
        bookedCount: 0,
      });
    }
  }

  return slots;
};

const seed = async () => {
  try {
    console.log('🌱 Connecting to database...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Museum.deleteMany({});
    await Slot.deleteMany({});

    // Create admin user
    console.log('👤 Creating users...');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@musemitra.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log(`   Admin: admin@musemitra.com / admin123`);

    const user = await User.create({
      name: 'Test User',
      email: 'user@musemitra.com',
      password: 'user123',
      role: 'user',
    });
    console.log(`   User:  user@musemitra.com / user123`);

    // Create museums
    console.log('🏛️  Creating museums...');
    const createdMuseums = await Museum.insertMany(museums);
    console.log(`   Created ${createdMuseums.length} museums`);

    // Create slots for each museum
    console.log('🎫 Creating time slots...');
    let totalSlots = 0;
    for (const museum of createdMuseums) {
      const slots = generateSlots(museum._id);
      await Slot.insertMany(slots);
      totalSlots += slots.length;
    }
    console.log(`   Created ${totalSlots} slots`);

    console.log('\n✅ Database seeded successfully!');
    console.log('━'.repeat(40));
    console.log('Admin Login:  admin@musemitra.com / admin123');
    console.log('User Login:   user@musemitra.com / user123');
    console.log('━'.repeat(40));

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seed();
