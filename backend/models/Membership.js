const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  club: { type: mongoose.Schema.Types.ObjectId, ref: 'Club', required: true },
  role: { type: String, default: 'member' }, // member, admin
  joinedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Membership', membershipSchema);