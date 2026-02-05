import express from 'express'
const app = express()
const port = 3000

app.set('view engine', 'hbs');
app.set('views', 'src/public');

app.use('/assets', express.static('src/assets'));
app.use(express.urlencoded({ extended: false }));

let contacts = [];
let projects = [];

app.get('/home', (req, res) => {
  res.render('index')
});

app.get('/myproject', (req, res) => {
  res.render('myproject', { projects })
});

app.post('/myproject', (req, res) => {
  const {
    projectName,
    startDate,
    finishDate,
    description,
    technologies
  } = req.body

  const project = {
    name: projectName,
    startDate,
    finishDate,
    description,
    technologies: Array.isArray(technologies)
      ? technologies
      : [technologies],
    image: 'https://dummyimage.com/300x200/cccccc/000000&text=No+Image'
  }

  projects.push(project)

  res.redirect('/myproject')
})

app.get('/contactme', (req, res) => {
  res.render('contactme')
});

app.post('/contactme', (req, res) => {
  let { name, phoneNum, email, yourMsg } = req.body;
  let contact = {
    name,
    phoneNum,
    email,
    yourMsg
  }

  contacts.push(contact);
  console.log(contacts);
  res.redirect('/contactme');
});


app.get('/detailproject/:id', (req, res) => {
  const id = req.params.id
  const project = projects[id]

  if (!project) {
    return res.redirect('/myproject')
  }

  res.render('detailproject', { project })
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
