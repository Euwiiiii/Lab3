const mongoose = require('mongoose');

// 1. Define the Schema (The structure/shape of your data)
const TalentSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    age: { 
        type: Number, 
        required: true 
    },
    email: { 
        type: String, 
        required: true,
        unique: true // This allows the "Error 11000" check to work
    },
    talent: { 
        type: String, 
        required: true 
    }
});

// 2. Create the Model and export it
// This 'Form' name is what you'll use to create 'new Form()' in your routes
module.exports = mongoose.model('Form', TalentSchema);