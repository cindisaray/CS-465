/* GET Travel page */

// Load the trip information from the JSON file
const trips = require('../../data/trips.json');

const travel = (req, res) => {
    res.render('travel', {
        title: 'Travlr Getaways',
        trips: trips
    });
};

module.exports = {
    travel
};
