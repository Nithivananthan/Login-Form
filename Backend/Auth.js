const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const route = express.Router();

const JWT_SECRET = 'your_jwt_secret_key_here';

const registerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const Register = mongoose.model('Register', registerSchema);


route.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await Register.findOne({ email });
    if (existingUser) return res.status(400).send({ error: 'Email already registered' });

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const newRegister = new Register({ name, email, password: hashedPassword });
    await newRegister.save();

    res.status(201).send({ message: 'User registered successfully' });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});


route.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await Register.findOne({ email });
    if (!user) return res.status(400).send({ error: 'Invalid email or password' });

    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(400).send({ error: 'Invalid email or password' });

    const token = jwt.sign(
      { _id: user._id, name: user.name, email: user.email },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.send({ token });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});


function verifyToken(req, res, next) {
  const authHeader = req.header('Authorization');
  if (!authHeader) return res.status(401).send({ error: 'Access Denied. No token provided.' });

  const token = authHeader.split(' ')[1];

  if (!token) return res.status(401).send({ error: 'Access Denied. Token missing.' });

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).send({ error: 'Invalid token' });
  }
}

route.get('/', verifyToken, async (req, res) => {
  try {
    const user = await Register.findById(req.user._id).select('-password');
    if (!user) return res.status(404).send({ error: 'User not found' });

    res.send(user);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

module.exports = route;
