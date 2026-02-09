import express from 'express'
import { Pool } from 'pg'
 
const db = new Pool({
  user: 'postgres',
  password: 'postgres',
  host: 'localhost',
  port: 5432,
  database: 'personalwebproject-db',
  max: 20,
});


const app = express()
const port = 3000

app.set('view engine', 'hbs');
app.set('views', 'src/public');

app.use('/assets', express.static('src/assets'));
app.use(express.urlencoded({ extended: false }));

let contacts = [];
let projects = [];

app.get('/home', home);
app.get('/myproject', myProject);
app.get('/contactme', contactMe);
app.get('/detailproject/:id', detailProject);
app.get('/editproject/:id', editProject);

app.post('/myproject', addProject);
app.post('/contactme', addContact);
app.post('/deleteproject/:id', deleteProject);
app.post('/editproject/:id', updateProject);

function home(req, res) {
  res.render('index')
};

async function myProject(req, res) {
  const result = await db.query(`SELECT * FROM projects ORDER BY id DESC`)

  res.render('myproject', { projects: result.rows })
};

function contactMe(req, res) {
  res.render('contactme')
};

async function addProject(req, res) {
  const {
    projectName,
    startDate,
    finishDate,
    description,
    technologies
  } = req.body
  
  const project = {
    projectName,
    startDate,
    finishDate,
    description,
    technologies: Array.isArray(technologies)
    ? technologies
    : [technologies],
    image: 'https://dummyimage.com/300x200/cccccc/000000&text=No+Image'
  }
  
  // projects.push(project)
  const query = await db.query(`INSERT INTO projects(name, created_at, updated_at, description, user_id) VALUES($1, $2, $3, $4, $5)`, 
    [
      project.projectName,
      project.startDate,
      project.finishDate,
      project.description,
      1
    ]
  );
  
  res.redirect('/myproject')
};

function detailProject(req, res) {
  const id = req.params.id
  const project = projects[id]
  
  if (!project) {
    return res.redirect('/myproject')
  }
  
  res.render('detailproject', { project })
};

function editProject(req, res) {
  const id = req.params.id
  const project = projects[id]
  
  if (!project) {
    return res.redirect('/myproject')
  }
  res.render('editproject', { project, id })
};

function addContact(req, res) {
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
};

function deleteProject(req, res) {
  const id = req.params.id
  
  projects.splice(id, 1)
  res.redirect('/myproject')
};

function updateProject(req, res) {
  const id = req.params.id
  
  const {
    projectName,
    startDate,
    finishDate,
    description,
    technologies
  } = req.body
  
  projects[id] = {
    ...projects[id],
    name: projectName,
    startDate,
    finishDate,
    description,
    technologies: technologies
    ? Array.isArray(technologies)
    ? technologies
    : [technologies]
    : []
  }
  
  res.redirect('/myproject')
};

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
