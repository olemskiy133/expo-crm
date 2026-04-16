require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const multer = require('multer');
const Tesseract = require('tesseract.js');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL);

const Contact = mongoose.model('Contact', {
  name: String,
  phone: String,
  email: String,
  company: String,
  position: String,
  comment: String,
});

app.post('/contacts', async (req, res) => {
  const c = await Contact.create(req.body);
  res.send(c);
});

app.get('/contacts', async (req, res) => {
  res.send(await Contact.find());
});

const upload = multer({ dest: 'uploads/' });

app.post('/scan', upload.single('image'), async (req, res) => {
  const result = await Tesseract.recognize(req.file.path, 'eng+rus');
  const text = result.data.text;

  res.send({
    parsed: {
      name: text.match(/([А-ЯA-Z][а-яa-z]+\s[А-ЯA-Z][а-яa-z]+)/)?.[0] || '',
      phone: text.match(/(\+?\d[\d\s\-]+)/)?.[0] || '',
      email: text.match(/[\w.-]+@[\w.-]+\.\w+/)?.[0] || ''
    }
  });
});

app.listen(process.env.PORT || 5000);
