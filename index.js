import express from 'express'
const app = express()
const port = 3000

app.set('view engine', 'hbs');
app.set('views', 'src/public');

app.use('/assets', express.static('src/assets'))

app.get('/home', (req, res) => {
  res.render('index')
});

app.get('/contactme', (req, res) => {
  res.render('contactme')
});

app.get('/myproject', (req, res) => {
  res.render('myproject')
});

app.get('/detailproject', (req, res) => {
  res.render('detailproject')
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
