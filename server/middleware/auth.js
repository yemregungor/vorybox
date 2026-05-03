const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    // Token header'dan gelir: "Authorization: Bearer xxxxx"
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Giriş yapmanız gerekiyor' });
    }

    // "Bearer xxxxx" → "xxxxx"
    const token = authHeader.split(' ')[1];

    // Token geçerli mi? Süresi dolmuş mu?
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Token'daki id ile kullanıcıyı bul, şifreyi getirme
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ message: 'Kullanıcı bulunamadı' });
    }

    next(); // Her şey tamam, devam et
  } catch (error) {
    res.status(401).json({ message: 'Geçersiz token' });
  }
};

module.exports = { protect };