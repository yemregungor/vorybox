const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Token oluşturan yardımcı fonksiyon
const generateToken = (id) => {
  return jwt.sign(
    { id },                          // Token içine kullanıcı id'si koy
    process.env.JWT_SECRET,          // Gizli anahtar ile imzala
    { expiresIn: '30d' }             // 30 gün geçerli
  );
};

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Email veya username daha önce alınmış mı?
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.status(400).json({
        message: existingUser.email === email
          ? 'Bu email zaten kullanılıyor'
          : 'Bu kullanıcı adı zaten alınmış'
      });
    }

    // Kullanıcıyı oluştur (şifre model içinde otomatik hashlenir)
    const user = await User.create({ username, email, password });

    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Kullanıcıyı bul
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: 'Email veya şifre hatalı' });
    }

    // Şifre doğru mu?
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Email veya şifre hatalı' });
    }

    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// GET /api/auth/me
const getMe = async (req, res) => {
  // protect middleware zaten req.user'ı doldurdu
  res.json(req.user);
};

module.exports = { register, login, getMe };