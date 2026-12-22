const mongoose = require('mongoose');
// const DB_NAME = require('../')

const connectDB = async () => {
    const mongoUrl = process.env.MONGOD_URL ;
    if (!mongoUrl) {
        throw new Error('MONGOD_URL is not set in the environment');
    }

    await mongoose.connect(mongoUrl, { dbName: 'zomatoReel' });
    console.log('MongoDB is connected!');
};

module.exports = connectDB;