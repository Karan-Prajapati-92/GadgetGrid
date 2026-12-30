require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('./model/Product');
const User = require('./model/User');
const bcrypt = require('bcryptjs');


const products = [
  {
    name: 'GadgetGrid Wireless Headphones',
    description: 'Comfortable over-ear headphones with clear sound and long battery life.',
    price: 79.99,
    category: 'Audio',
    stock: 35,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    rating: 4.6,
    numReviews: 18
  },
  {
    name: 'GadgetGrid Smart Watch',
    description: 'A lightweight smartwatch with activity tracking and phone notifications.',
    price: 129.99,
    category: 'Wearables',
    stock: 24,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
    rating: 4.4,
    numReviews: 12
  },
  {
    name: 'GadgetGrid Bluetooth Speaker',
    description: 'Portable water-resistant speaker for music at home or on the go.',
    price: 49.99,
    category: 'Audio',
    stock: 42,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800',
    rating: 4.7,
    numReviews: 27
  },
  {
    name: 'GadgetGrid 10-inch Tablet',
    description: 'A versatile tablet for browsing, streaming, reading, and everyday tasks.',
    price: 249.99,
    category: 'Tablets',
    stock: 16,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800',
    rating: 4.3,
    numReviews: 9
  },
  {
    name: 'GadgetGrid 20W USB-C Charger',
    description: 'Compact fast wall charger compatible with USB-C phones and accessories.',
    price: 19.99,
    category: 'Accessories',
    stock: 80,
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800',
    rating: 4.5,
    numReviews: 31
  },
  {
    name: 'GadgetGrid Mechanical Keyboard',
    description: 'A compact mechanical keyboard with tactile keys for work and gaming.',
    price: 89.99,
    category: 'Computer Accessories',
    stock: 21,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800',
    rating: 4.8,
    numReviews: 15
  },
  {
    name: 'GadgetGrid Wireless Mouse',
    description: 'An ergonomic wireless mouse with adjustable sensitivity and quiet clicks.',
    price: 34.99,
    category: 'Computer Accessories',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800',
    rating: 4.2,
    numReviews: 11
  },
  {
    name: 'GadgetGrid 4K Action Camera',
    description: 'A pocket-sized action camera for capturing travel and outdoor adventures.',
    price: 179.99,
    category: 'Cameras',
    stock: 13,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800',
    rating: 4.5,
    numReviews: 8
  },

  // Additional 22 Products

  {
    name: 'GadgetGrid Premium Laptop',
    description: 'A slim performance laptop designed for productivity, multitasking and entertainment.',
    price: 899.99,
    category: 'Laptops',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    rating: 4.8,
    numReviews: 42
  },
  {
    name: 'GadgetGrid Wireless Earbuds',
    description: 'True wireless earbuds with rich audio, comfortable fit and a compact charging case.',
    price: 59.99,
    category: 'Audio',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800',
    rating: 4.6,
    numReviews: 35
  },
  {
    name: 'GadgetGrid DSLR Camera',
    description: 'A versatile digital camera for professional photography and creative content.',
    price: 749.99,
    category: 'Cameras',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800',
    rating: 4.7,
    numReviews: 29
  },
  {
    name: 'GadgetGrid Gaming Controller',
    description: 'An ergonomic wireless controller with responsive buttons for immersive gaming.',
    price: 69.99,
    category: 'Gaming',
    stock: 32,
    image: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=800',
    rating: 4.5,
    numReviews: 21
  },
  {
    name: 'GadgetGrid Gaming Headset',
    description: 'Over-ear gaming headset with immersive sound and a comfortable padded design.',
    price: 94.99,
    category: 'Gaming',
    stock: 26,
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=800',
    rating: 4.7,
    numReviews: 19
  },
  {
    name: 'GadgetGrid Portable SSD',
    description: 'High-speed portable storage drive for backing up files and transferring data.',
    price: 109.99,
    category: 'Storage',
    stock: 38,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800',
    rating: 4.6,
    numReviews: 16
  },
  {
    name: 'GadgetGrid Smartphone',
    description: 'A modern smartphone with a vibrant display, powerful processor and advanced camera.',
    price: 599.99,
    category: 'Smartphones',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
    rating: 4.8,
    numReviews: 47
  },
  {
    name: 'GadgetGrid Wireless Charging Pad',
    description: 'A sleek wireless charging pad for convenient everyday device charging.',
    price: 29.99,
    category: 'Accessories',
    stock: 55,
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800',
    rating: 4.3,
    numReviews: 14
  },
  {
    name: 'GadgetGrid 27-inch Monitor',
    description: 'A large high-resolution monitor with crisp visuals for work and entertainment.',
    price: 329.99,
    category: 'Monitors',
    stock: 14,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800',
    rating: 4.7,
    numReviews: 26
  },
  {
    name: 'GadgetGrid Gaming Laptop',
    description: 'A powerful laptop built for demanding games, creative workloads and multitasking.',
    price: 1299.99,
    category: 'Laptops',
    stock: 9,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800',
    rating: 4.9,
    numReviews: 38
  },
  {
    name: 'GadgetGrid Smart Home Camera',
    description: 'A compact indoor security camera for monitoring your home remotely.',
    price: 74.99,
    category: 'Smart Home',
    stock: 27,
    image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=800',
    rating: 4.4,
    numReviews: 17
  },
  {
    name: 'GadgetGrid Fitness Tracker',
    description: 'A lightweight fitness band that tracks daily activity and workout progress.',
    price: 44.99,
    category: 'Wearables',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1557935728-e6d1eaabe558?w=800',
    rating: 4.5,
    numReviews: 23
  },
  {
    name: 'GadgetGrid Mini Projector',
    description: 'A portable projector for enjoying movies, presentations and entertainment on a large screen.',
    price: 219.99,
    category: 'Accessories',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800',
    rating: 4.6,
    numReviews: 20
  },
  {
    name: 'GadgetGrid Tablet Keyboard',
    description: 'A slim wireless keyboard designed to improve tablet productivity and typing comfort.',
    price: 54.99,
    category: 'Computer Accessories',
    stock: 33,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800',
    rating: 4.3,
    numReviews: 11
  },
  {
    name: 'GadgetGrid USB-C Hub',
    description: 'A multiport USB-C hub with versatile connectivity for laptops and tablets.',
    price: 39.99,
    category: 'Accessories',
    stock: 65,
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=800',
    rating: 4.5,
    numReviews: 28
  },
  {
    name: 'GadgetGrid Smart Home Display',
    description: 'A smart display for managing connected devices and enjoying digital entertainment.',
    price: 149.99,
    category: 'Smart Home',
    stock: 17,
  image: 'https://seeyoutmrw.com/cdn/shop/files/amazon-echo-show-8-3rd-gen-2023685.jpg?v=1765428368&width=2000',
    rating: 4.6,
    numReviews: 13
  },
  {
    name: 'GadgetGrid Premium Microphone',
    description: 'A high-quality desktop microphone for streaming, podcasting and online meetings.',
    price: 119.99,
    category: 'Audio',
    stock: 22,
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800',
    rating: 4.8,
    numReviews: 32
  },
  {
    name: 'GadgetGrid VR Headset',
    description: 'An immersive virtual reality headset for interactive gaming and digital experiences.',
    price: 399.99,
    category: 'Gaming',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800',
    rating: 4.7,
    numReviews: 24
  },
  {
    name: 'GadgetGrid Portable Power Bank',
    description: 'A high-capacity portable power bank for charging smartphones and other devices.',
    price: 49.99,
    category: 'Accessories',
    stock: 70,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800',
    rating: 4.4,
    numReviews: 36
  },
  {
    name: 'GadgetGrid Ergonomic Office Chair',
    description: 'An adjustable ergonomic chair designed for comfortable long working sessions.',
    price: 279.99,
    category: 'Office Setup',
    stock: 11,
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800',
    rating: 4.6,
    numReviews: 18
  },
  {
    name: 'GadgetGrid LED Desk Lamp',
    description: 'A modern adjustable LED desk lamp with a clean design for home and office desks.',
    price: 39.99,
    category: 'Office Setup',
    stock: 44,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
    rating: 4.5,
    numReviews: 15
  },
  {
    name: 'GadgetGrid Digital Camera Lens',
    description: 'A versatile camera lens designed for detailed photography and creative shots.',
    price: 299.99,
    category: 'Cameras',
    stock: 7,
    image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=800',
    rating: 4.7,
    numReviews: 12
  },
  {
    name: 'GadgetGrid Smart LED Light',
    description: 'Color-changing smart lighting to create personalized lighting scenes at home.',
    price: 24.99,
    category: 'Smart Home',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
    rating: 4.4,
    numReviews: 22
  },

  {
    name: 'GadgetGrid Premium Smart TV',
    description: 'A stunning 4K smart television with vibrant colors, streaming apps and immersive entertainment.',
    price: 699.99,
    category: 'Smart Home',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
    rating: 4.8,
    numReviews: 34
  },
  {
    name: 'GadgetGrid Premium Gaming Mouse',
    description: 'A high-precision gaming mouse with customizable buttons, RGB lighting and ergonomic comfort.',
    price: 64.99,
    category: 'Gaming',
    stock: 29,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800',
    rating: 4.7,
    numReviews: 25
  },
  {
    name: 'GadgetGrid Studio Webcam',
    description: 'A full HD webcam with crystal-clear video quality, ideal for meetings, streaming and online classes.',
    price: 84.99,
    category: 'Computer Accessories',
    stock: 36,
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800',
    rating: 4.6,
    numReviews: 19
  }

];

const seedDatabase = async () => {
	if (!process.env.MONGO_URI) {
		throw new Error('MONGO_URI is missing. Set it in Backend/.env before seeding.');
	}

	await mongoose.connect(process.env.MONGO_URI.trim());

	const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
	const adminPassword = process.env.ADMIN_PASSWORD;
	if (!adminEmail || !adminPassword || adminPassword.length < 8) {
		throw new Error('Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 8 characters in Backend/.env.');
	}

	const hashedAdminPassword = await bcrypt.hash(adminPassword, 10);
	await User.findOneAndUpdate(
		{ email: adminEmail },
		{
			$set: { name: 'Admin', email: adminEmail, password: hashedAdminPassword, role: 'admin' },
			$setOnInsert: { verified: false }
		},
		{ upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
	);
	console.log(`Admin account ready for ${adminEmail}.`);

	const result = await Product.bulkWrite(
		products.map((product) => ({
			updateOne: {
				filter: { name: product.name },
				update: { $setOnInsert: product },
				upsert: true
			}
		}))
	);

	console.log(`Seed complete: ${result.upsertedCount} products added; existing products were kept.`);
};

seedDatabase()
	.catch((error) => {
		console.error('Failed to seed database:', error.message);
		process.exitCode = 1;
	})
	.finally(async () => {
		await mongoose.disconnect();
	});
