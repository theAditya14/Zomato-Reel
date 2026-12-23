const mongoose = require('mongoose');
// const DB_NAME = require('../')

const connectDB = async () => {
    const mongoUrl = "mongodb+srv://thevikramaditya200514_db_user:G6CODEDQI0kexVsH@zomatoreel.gnescir.mongodb.net/" ;
    if (!mongoUrl) {
        throw new Error('MONGOD_URL is not set in the environment');
    }

    await mongoose.connect(mongoUrl, { dbName: 'zomatoReel' });
    console.log('MongoDB is connected!');
};

module.exports = connectDB;