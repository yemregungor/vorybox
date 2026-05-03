const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Kullanıcı adı zorunlu'],
    unique: true,
    trim: true,        // Baştaki/sondaki boşlukları temizler
    minlength: [3, 'Kullanıcı adı en az 3 karakter olmalı']
  },
  email: {
    type: String,
    required: [true, 'Email zorunlu'],
    unique: true,
    lowercase: true,   // Otomatik küçük harfe çevirir
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Şifre zorunlu'],
    minlength: [6, 'Şifre en az 6 karakter olmalı']
  },
  avatar: {
    type: String,
    default: ''
  }
}, {
  timestamps: true   // createdAt ve updatedAt otomatik eklenir
});

// Şifreyi kaydetmeden önce hashle
// "pre save hook" — kayıt öncesi otomatik çalışır
userSchema.pre('save', async function() {
  // Şifre değişmediyse tekrar hashleme
  if (!this.isModified('password')) return;
  
  // 10 = salt rounds, ne kadar yüksekse o kadar güvenli ama yavaş
  this.password = await bcrypt.hash(this.password, 10);
});

// Şifre karşılaştırma metodu
// Kullanıcı giriş yaparken kullanacağız
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);