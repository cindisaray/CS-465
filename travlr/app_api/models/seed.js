const mongoose = require('./db');
const Trip = require('./travlr');

// Read seed data from JSON file
const fs = require('fs');
const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

// Delete existing records, then insert seed data
const seedDB = async () => {
    await mongoose.connection.asPromise();
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
};

// Seed the database and close the connection
seedDB()
    .then(async () => {
        console.log('Trips successfully added to the database');
        await mongoose.connection.close();
        process.exit(0);
    })
    .catch(async (err) => {
        console.error('Error seeding database:', err);
        await mongoose.connection.close();
        process.exit(1);
    });