const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
  try {
    const token = req.header('Authorization');
    if (!token) return res.status(401).send('Access Denied');

    const verified = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(verified._id);
    
    // Logic: Token DB lo unna token ki match avvali
    if (!user || user.token !== token) {
      return res.status(403).send('Session expired or logged in elsewhere.');
    }
    
    req.user = user;
    next();
  } catch (err) {
    res.status(400).send('Invalid Token');
  }
};