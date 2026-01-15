const express = require('express');
const path = require('path');
const session = require('express-session');
const app = express();


const db = require('./db');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 'admin_secret_key',
  resave: false,
  saveUninitialized: true
}));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/about', (req, res) => {
  res.render('about');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/project', (req, res) => {
  res.render('project');
});

app.get('/process', (req, res) => {
  res.render('process');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err) => {
    if (err) {
      console.log(err);
      return res.send('Error saving data');
    }
    res.redirect('/contact'); 
  });
});

app.use((req, res) => {
  res.status(404).send('Page not found');
});

app.listen(3000);
