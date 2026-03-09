import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.auditLog.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.review.deleteMany();
  await prisma.traveler.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.package.deleteMany();
  await prisma.hotel.deleteMany();
  await prisma.user.deleteMany();
  await prisma.setting.deleteMany();

  // Create Super Admin
  const superAdminPassword = await bcrypt.hash('superadmin123', 10);
  const superAdmin = await prisma.user.create({
    data: {
      email: 'superadmin@sahlaway.com',
      password: superAdminPassword,
      name: 'Super Administrator',
      phone: '+966501234567',
      nationality: 'Saudi',
      role: 'ADMIN',
    },
  });

  // Create Admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@sahlaway.com',
      password: adminPassword,
      name: 'Admin User',
      phone: '+966501234568',
      nationality: 'Saudi',
      role: 'ADMIN',
    },
  });

  // Create Manager
  const managerPassword = await bcrypt.hash('manager123', 10);
  const manager = await prisma.user.create({
    data: {
      email: 'manager@sahlaway.com',
      password: managerPassword,
      name: 'Operations Manager',
      phone: '+966501234569',
      nationality: 'Saudi',
      role: 'MANAGER',
    },
  });

  // Create Staff
  const staffPassword = await bcrypt.hash('staff123', 10);
  const staff = await prisma.user.create({
    data: {
      email: 'staff@sahlaway.com',
      password: staffPassword,
      name: 'Staff Member',
      phone: '+966501234570',
      nationality: 'Saudi',
      role: 'STAFF',
    },
  });

  // Create sample customer
  const customerPassword = await bcrypt.hash('customer123', 10);
  const customer = await prisma.user.create({
    data: {
      email: 'customer@example.com',
      password: customerPassword,
      name: 'Ahmed Mohammed',
      phone: '+966501111111',
      nationality: 'Saudi',
      role: 'CUSTOMER',
    },
  });

  // Create another customer
  const customer2Password = await bcrypt.hash('customer123', 10);
  const customer2 = await prisma.user.create({
    data: {
      email: 'fatima@example.com',
      password: customer2Password,
      name: 'Fatima Hassan',
      phone: '+966502222222',
      nationality: 'UAE',
      role: 'CUSTOMER',
    },
  });

  // Create Visa Agent
  const visaAgentPassword = await bcrypt.hash('visa123', 10);
  const visaAgent = await prisma.user.create({
    data: {
      email: 'visa@sahlaway.com',
      password: visaAgentPassword,
      name: 'Visa Services Agent',
      phone: '+966503333333',
      nationality: 'Saudi',
      role: 'VISA_AGENT',
    },
  });

  // Create Ticket Agent
  const ticketAgentPassword = await bcrypt.hash('ticket123', 10);
  const ticketAgent = await prisma.user.create({
    data: {
      email: 'ticket@sahlaway.com',
      password: ticketAgentPassword,
      name: 'Ticket Booking Agent',
      phone: '+966504444444',
      nationality: 'Saudi',
      role: 'TICKET_AGENT',
    },
  });

  // Create Group Organiser
  const groupOrganiserPassword = await bcrypt.hash('group123', 10);
  const groupOrganiser = await prisma.user.create({
    data: {
      email: 'group@sahlaway.com',
      password: groupOrganiserPassword,
      name: 'Group Organiser',
      phone: '+966505555555',
      nationality: 'Saudi',
      role: 'GROUP_ORGANISER',
    },
  });

  // Create Hotels in Makkah
  const makkahHotels = await Promise.all([
    prisma.hotel.create({
      data: {
        name: 'Clock Royal Tower - Makkah',
        city: 'Makkah',
        rating: 5.0,
        distanceToHaram: 50,
        amenities: JSON.stringify([
          'Free WiFi', '24/7 Room Service', 'Prayer Area', 'Restaurant', 
          'Gym', 'Business Center', 'Concierge', 'Elevator'
        ]),
        description: 'Luxury 5-star hotel located within the Abraj Al Bait complex, offering direct views of the Holy Kaaba.',
        images: JSON.stringify(['/images/hotels/makkah-royal-1.jpg']),
      },
    }),
    prisma.hotel.create({
      data: {
        name: 'Hilton Suites Makkah',
        city: 'Makkah',
        rating: 4.5,
        distanceToHaram: 200,
        amenities: JSON.stringify([
          'Free WiFi', 'Restaurant', 'Prayer Area', 'Room Service', 
          'Coffee Shop', 'Parking'
        ]),
        description: 'Premium hotel with spacious suites in the heart of Makkah.',
        images: JSON.stringify(['/images/hotels/makkah-hilton-1.jpg']),
      },
    }),
    prisma.hotel.create({
      data: {
        name: 'Al Marwa Rayhaan by Rotana',
        city: 'Makkah',
        rating: 5.0,
        distanceToHaram: 100,
        amenities: JSON.stringify([
          'Free WiFi', 'Multiple Restaurants', 'Prayer Area', 'Spa', 
          'Gym', 'Business Center', '24/7 Service'
        ]),
        description: 'Award-winning 5-star hotel with exceptional hospitality and Haram views.',
        images: JSON.stringify(['/images/hotels/makkah-rotana-1.jpg']),
      },
    }),
    prisma.hotel.create({
      data: {
        name: 'Pullman ZamZam Makkah',
        city: 'Makkah',
        rating: 5.0,
        distanceToHaram: 150,
        amenities: JSON.stringify([
          'Free WiFi', 'Fine Dining', 'Prayer Area', 'Fitness Center', 
          'Concierge', 'Meeting Rooms'
        ]),
        description: 'Contemporary luxury hotel with world-class amenities.',
        images: JSON.stringify(['/images/hotels/makkah-pullman-1.jpg']),
      },
    }),
  ]);

  // Create Hotels in Madinah
  const madinahHotels = await Promise.all([
    prisma.hotel.create({
      data: {
        name: 'The Oberoi Madinah',
        city: 'Madinah',
        rating: 5.0,
        distanceToHaram: 50,
        amenities: JSON.stringify([
          'Free WiFi', 'Luxury Spa', 'Fine Dining', 'Prayer Area', 
          'Concierge', '24/7 Room Service', 'Business Center'
        ]),
        description: 'Ultra-luxury hotel with direct views of the Prophet\'s Mosque.',
        images: JSON.stringify(['/images/hotels/madinah-oberoi-1.jpg']),
      },
    }),
    prisma.hotel.create({
      data: {
        name: 'Madinah Hilton',
        city: 'Madinah',
        rating: 4.5,
        distanceToHaram: 100,
        amenities: JSON.stringify([
          'Free WiFi', 'Restaurant', 'Prayer Area', 'Room Service', 
          'Coffee Lounge', 'Business Center'
        ]),
        description: 'Modern hotel walking distance from the Prophet\'s Mosque.',
        images: JSON.stringify(['/images/hotels/madinah-hilton-1.jpg']),
      },
    }),
    prisma.hotel.create({
      data: {
        name: 'Shaza Al Madina',
        city: 'Madinah',
        rating: 5.0,
        distanceToHaram: 80,
        amenities: JSON.stringify([
          'Free WiFi', 'Luxury Restaurant', 'Prayer Area', 'Spa', 
          'Concierge', 'Fitness Center'
        ]),
        description: 'Boutique luxury hotel with artistic Islamic design.',
        images: JSON.stringify(['/images/hotels/madinah-shaza-1.jpg']),
      },
    }),
    prisma.hotel.create({
      data: {
        name: 'Anwar Al Madinah Mövenpick',
        city: 'Madinah',
        rating: 4.5,
        distanceToHaram: 50,
        amenities: JSON.stringify([
          'Free WiFi', 'Multiple Restaurants', 'Prayer Area', 'Coffee Shop', 
          'Room Service', 'Parking'
        ]),
        description: 'Premium hotel with excellent location near the Prophet\'s Mosque.',
        images: JSON.stringify(['/images/hotels/madinah-movenpick-1.jpg']),
      },
    }),
  ]);

  // Create Umrah Packages
  const packages = await Promise.all([
    prisma.package.create({
      data: {
        name: 'Al-Noor Economy Package',
        description: 'An affordable Umrah experience without compromising on essential comforts.',
        duration: 7,
        price: 3500,
        currency: 'MUR',
        availableSeats: 50,
        bookedSeats: 12,
        startDate: new Date('2025-02-01'),
        endDate: new Date('2025-02-07'),
        images: JSON.stringify(['/images/packages/economy-1.jpg']),
        itinerary: JSON.stringify([
          { day: 1, title: 'Arrival in Jeddah', description: 'Arrive at King Abdulaziz International Airport. Transfer to Makkah.' },
          { day: 2, title: 'Umrah Performance', description: 'Perform Umrah with guided assistance.' },
          { day: 3, title: 'Makkah Stay', description: 'Free day for prayers at the Haram.' },
          { day: 4, title: 'Makkah to Madinah', description: 'Travel to Madinah by coach.' },
          { day: 5, title: 'Madinah Stay', description: 'Prayers at the Prophet\'s Mosque.' },
          { day: 6, title: 'Madinah Stay', description: 'Visit Quba Mosque.' },
          { day: 7, title: 'Departure', description: 'Transfer to Madinah Airport.' }
        ]),
        inclusions: JSON.stringify([
          'Return airport transfers',
          '3 nights in Makkah (3-star hotel)',
          '3 nights in Madinah (3-star hotel)',
          'Daily breakfast',
          'Ground transportation',
          'Guided Umrah assistance',
          'Ziyarah tours',
          'Travel insurance'
        ]),
        exclusions: JSON.stringify([
          'International airfare',
          'Visa fees',
          'Lunch and dinner',
          'Personal expenses'
        ]),
        makkahHotelId: makkahHotels[1].id,
        madinahHotelId: madinahHotels[1].id,
        isActive: true,
        featured: false,
      },
    }),
    prisma.package.create({
      data: {
        name: 'Safa Standard Package',
        description: 'A well-balanced Umrah package offering quality accommodations and comprehensive services.',
        duration: 10,
        price: 6500,
        currency: 'MUR',
        availableSeats: 40,
        bookedSeats: 18,
        startDate: new Date('2025-02-10'),
        endDate: new Date('2025-02-19'),
        images: JSON.stringify(['/images/packages/standard-1.jpg']),
        itinerary: JSON.stringify([
          { day: 1, title: 'VIP Arrival', description: 'VIP meet and greet at Jeddah Airport.' },
          { day: 2, title: 'Umrah Performance', description: 'Guided Umrah with experienced guide.' },
          { day: 3, title: 'Makkah Exploration', description: 'Ziyarah tour of historical sites.' },
          { day: 4, title: 'Makkah Stay', description: 'Full day for personal worship.' },
          { day: 5, title: 'Makkah to Madinah', description: 'Comfortable coach to Madinah.' },
          { day: 6, title: 'Madinah Experience', description: 'Visit Rawdah Al-Sharifa.' },
          { day: 7, title: 'Madinah Stay', description: 'Free day for prayers.' },
          { day: 8, title: 'Madinah Stay', description: 'Full day for worship.' },
          { day: 9, title: 'Madinah Stay', description: 'Final day of prayers.' },
          { day: 10, title: 'Departure', description: 'Transfer to airport.' }
        ]),
        inclusions: JSON.stringify([
          'VIP airport meet and greet',
          'Return private transfers',
          '4 nights in Makkah (4-star hotel)',
          '5 nights in Madinah (4-star hotel)',
          'Daily breakfast and dinner',
          'Expert religious guide',
          'All ziyarah tours',
          'Travel insurance'
        ]),
        exclusions: JSON.stringify([
          'International airfare',
          'Visa fees',
          'Lunch meals',
          'Personal expenses'
        ]),
        makkahHotelId: makkahHotels[0].id,
        madinahHotelId: madinahHotels[0].id,
        isActive: true,
        featured: true,
      },
    }),
    prisma.package.create({
      data: {
        name: 'Marwa Premium Package',
        description: 'Experience Umrah in ultimate comfort with luxury 5-star accommodations near the Haram.',
        duration: 14,
        price: 12500,
        currency: 'MUR',
        availableSeats: 25,
        bookedSeats: 8,
        startDate: new Date('2025-03-01'),
        endDate: new Date('2025-03-14'),
        images: JSON.stringify(['/images/packages/premium-1.jpg']),
        itinerary: JSON.stringify([
          { day: 1, title: 'VIP Arrival', description: 'Private luxury vehicle transfer.' },
          { day: 2, title: 'Private Umrah', description: 'Private guided Umrah with scholar.' },
          { day: 3, title: 'Makkah Luxury Stay', description: 'Premium room service.' },
          { day: 4, title: 'Makkah Activities', description: 'Islamic history tour.' },
          { day: 5, title: 'Makkah Stay', description: 'Access to exclusive prayer areas.' },
          { day: 6, title: 'Makkah Stay', description: 'Private religious consultations.' },
          { day: 7, title: 'Journey to Madinah', description: 'Private luxury vehicle transfer.' },
          { day: 8, title: 'Madinah Excellence', description: 'Reserved Rawdah visit.' },
          { day: 9, title: 'Madinah Ziyarah', description: 'Private ziyarah tour.' },
          { day: 10, title: 'Madinah Stay', description: 'Full day for prayers.' },
          { day: 11, title: 'Madinah Stay', description: 'Free day for worship.' },
          { day: 12, title: 'Madinah Stay', description: 'Final days of reflection.' },
          { day: 13, title: 'Madinah Stay', description: 'Farewell dinner.' },
          { day: 14, title: 'VIP Departure', description: 'Private transfer to airport.' }
        ]),
        inclusions: JSON.stringify([
          'VIP airport services',
          'Private luxury transfers',
          '6 nights in Makkah (5-star Haram view)',
          '7 nights in Madinah (5-star Haram view)',
          'All meals included',
          'Private religious guide',
          'Personal attendant service',
          'VIP Rawdah arrangements',
          'Premium travel insurance'
        ]),
        exclusions: JSON.stringify([
          'International airfare',
          'Visa fees',
          'Personal shopping',
          'Tips and gratuities'
        ]),
        makkahHotelId: makkahHotels[2].id,
        madinahHotelId: madinahHotels[2].id,
        isActive: true,
        featured: true,
      },
    }),
    prisma.package.create({
      data: {
        name: 'Ramadan Special Package',
        description: 'Experience Umrah during the holy month of Ramadan with special arrangements.',
        duration: 15,
        price: 15000,
        currency: 'MUR',
        availableSeats: 20,
        bookedSeats: 5,
        startDate: new Date('2025-03-10'),
        endDate: new Date('2025-03-24'),
        images: JSON.stringify(['/images/packages/ramadan-1.jpg']),
        itinerary: JSON.stringify([
          { day: 1, title: 'Ramadan Arrival', description: 'Welcome during Ramadan.' },
          { day: 2, title: 'First Umrah', description: 'Perform Umrah in Ramadan.' },
          { day: 3, title: 'Makkah Ramadan', description: 'Day of fasting and worship.' },
          { day: 4, title: 'Makkah Stay', description: 'Continue worship.' },
          { day: 5, title: 'Makkah Stay', description: 'Spiritual programs.' },
          { day: 6, title: 'Makkah Stay', description: 'Preparation for last ten nights.' },
          { day: 7, title: 'Makkah to Madinah', description: 'Travel to Madinah.' },
          { day: 8, title: 'Madinah Ramadan', description: 'Full day in Madinah.' },
          { day: 9, title: 'Madinah Stay', description: 'Continue worship.' },
          { day: 10, title: 'Madinah Stay', description: 'Community Iftar.' },
          { day: 11, title: 'Madinah Stay', description: 'Day of reflection.' },
          { day: 12, title: 'Return to Makkah', description: 'Return for remaining days.' },
          { day: 13, title: 'Makkah Return', description: 'Final days of worship.' },
          { day: 14, title: 'Makkah Stay', description: 'Last full day.' },
          { day: 15, title: 'Departure', description: 'Farewell to holy lands.' }
        ]),
        inclusions: JSON.stringify([
          'VIP airport meet and greet',
          'Return private transfers',
          '7 nights in Makkah (5-star hotel)',
          '7 nights in Madinah (5-star hotel)',
          'Daily Iftar and Suhoor',
          'Expert religious guides',
          'Taraweeh arrangements',
          'Spiritual lectures',
          'Travel insurance'
        ]),
        exclusions: JSON.stringify([
          'International airfare',
          'Visa fees',
          'Personal expenses',
          'Tips'
        ]),
        makkahHotelId: makkahHotels[2].id,
        madinahHotelId: madinahHotels[2].id,
        isActive: true,
        featured: true,
      },
    }),
  ]);

  // Create sample bookings
  const booking1 = await prisma.booking.create({
    data: {
      referenceNumber: 'SW-DEMO-001',
      userId: customer.id,
      packageId: packages[1].id,
      status: 'CONFIRMED',
      paymentStatus: 'PAID',
      totalAmount: 13000,
      paidAmount: 13000,
      travelDate: new Date('2025-02-10'),
      returnDate: new Date('2025-02-19'),
      roomType: 'double',
      roomCount: 1,
      contactPhone: '+966501111111',
      contactEmail: 'customer@example.com',
      travelers: {
        create: [
          {
            firstName: 'Ahmed',
            lastName: 'Mohammed',
            dateOfBirth: '1985-05-15',
            gender: 'male',
            nationality: 'Saudi',
            passportNumber: 'SA123456789',
            relationship: 'self',
          },
          {
            firstName: 'Sara',
            lastName: 'Mohammed',
            dateOfBirth: '1988-08-20',
            gender: 'female',
            nationality: 'Saudi',
            passportNumber: 'SA987654321',
            relationship: 'spouse',
          },
        ],
      },
    },
  });

  const booking2 = await prisma.booking.create({
    data: {
      referenceNumber: 'SW-DEMO-002',
      userId: customer2.id,
      packageId: packages[2].id,
      status: 'PENDING',
      paymentStatus: 'UNPAID',
      totalAmount: 25000,
      paidAmount: 0,
      travelDate: new Date('2025-03-01'),
      returnDate: new Date('2025-03-14'),
      roomType: 'double',
      roomCount: 1,
      contactPhone: '+966502222222',
      contactEmail: 'fatima@example.com',
      specialRequests: 'Need wheelchair assistance for elderly parent',
      travelers: {
        create: [
          {
            firstName: 'Fatima',
            lastName: 'Hassan',
            dateOfBirth: '1975-03-10',
            gender: 'female',
            nationality: 'UAE',
            passportNumber: 'AE123456789',
            relationship: 'self',
          },
        ],
      },
    },
  });

  // Create audit logs
  await prisma.auditLog.createMany({
    data: [
      {
        userId: admin.id,
        action: 'CREATE',
        entity: 'Booking',
        entityId: booking1.id,
        details: JSON.stringify({ referenceNumber: 'SW-DEMO-001' }),
      },
      {
        userId: admin.id,
        action: 'UPDATE',
        entity: 'Booking',
        entityId: booking1.id,
        details: JSON.stringify({ status: 'CONFIRMED', paymentStatus: 'PAID' }),
      },
    ],
  });

  // Create settings
  await prisma.setting.createMany({
    data: [
      { key: 'site_name', value: 'Sahlaway' },
      { key: 'contact_email', value: 'info@sahlaway.com' },
      { key: 'contact_phone', value: '+966 12 345 6789' },
      { key: 'currency', value: 'MUR' },
      { key: 'booking_prefix', value: 'SW' },
    ],
  });

  console.log('✅ Seed data created successfully!');
  console.log('');
  console.log('🔐 User Accounts:');
  console.log('  Super Admin:      superadmin@sahlaway.com / superadmin123');
  console.log('  Admin:            admin@sahlaway.com / admin123');
  console.log('  Manager:          manager@sahlaway.com / manager123');
  console.log('  Staff:            staff@sahlaway.com / staff123');
  console.log('  Visa Agent:       visa@sahlaway.com / visa123');
  console.log('  Ticket Agent:     ticket@sahlaway.com / ticket123');
  console.log('  Group Organiser:  group@sahlaway.com / group123');
  console.log('  Customer:         customer@example.com / customer123');
  console.log('  Customer 2:       fatima@example.com / customer123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
