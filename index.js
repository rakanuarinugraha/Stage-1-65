import express from 'express'
import { Pool } from 'pg'
import multer from 'multer';
import path from 'path';
 
const db = new Pool({
  user: 'postgres',
  password: 'postgres',
  host: 'localhost',
  port: 5432,
  database: 'personalwebproject-db',
  max: 20,
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'src/uploads')
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname
    cb(null, uniqueName)
  }
});

const upload = multer({storage});


const app = express()
const port = 3000

app.set('view engine', 'hbs');
app.set('views', 'src/public');

app.use('/assets', express.static('src/assets'));
app.use(express.urlencoded({ extended: false }));
app.use('/uploads', express.static('src/uploads'));

let contacts = [];

app.get('/home', home);
app.get('/myproject', myProject);
app.get('/contactme', contactMe);
app.get('/detailproject/:id', detailProject);
app.get('/editproject/:id', editProject);

app.post('/myproject', upload.single('image'), addProject);
app.post('/contactme', addContact);
app.post('/deleteproject/:id', deleteProject);
app.post('/editproject/:id', upload.single('image'), updateProject);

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
  
  // const project = {
  //   projectName,
  //   startDate,
  //   finishDate,
  //   description,
  //   technologies: Array.isArray(technologies)
  //   ? technologies
  //   : [technologies],
  //   image: 'https://dummyimage.com/300x200/cccccc/000000&text=No+Image'
  // }

  const imagePath = req.file
  ? `/uploads/${req.file.filename}`
  : 'https://dummyimage.com/300x200/cccccc/000000&text=No+Image'
  
  // projects.push(project)
  const result = await db.query(`INSERT INTO projects(name, created_at, updated_at, description, image, user_id) VALUES($1, $2, $3, $4, $5, $6)
    RETURNING id`, 
    [
      projectName,
      startDate,
      finishDate,
      description,
      imagePath,
      1
    ]
  );

  const projectId = result.rows[0].id

  const techs = Array.isArray(technologies)
  ? technologies
  : [technologies]

  for (const tech of techs) {
    const techQuery = await db.query(`SELECT id FROM technologies WHERE technology = $1`, [tech])

  const technologyId = techQuery.rows[0].id

  await db.query(`INSERT INTO project_technologies(project_id, technology_id, created_at) VALUES($1, $2, NOW())`, [projectId, technologyId])

  };
  
  res.redirect('/myproject')
};

async function detailProject(req, res) {
  const id = req.params.id

  const result = await db.query(`
    SELECT 
      p.*,
      t.technology
    FROM projects p
    LEFT JOIN project_technologies pt ON pt.project_id = p.id
    LEFT JOIN technologies t ON t.id = pt.technology_id
    WHERE p.id = $1
  `, [id])

  if (result.rows.length === 0) {
    return res.redirect('/myproject')
  }

  // ambil data project dari baris pertama
  const project = {
    ...result.rows[0],
    startDate: formatDate(result.rows[0].created_at),
    finishDate: formatDate(result.rows[0].updated_at),
    technologies: []
  }

  // kumpulkan technologies
  for (const row of result.rows) {
    if (row.technology) {
      project.technologies.push(row.technology)
    }
  }

  res.render('detailproject', { project })
};

async function editProject(req, res) {
  const id = req.params.id

  const result = await db.query(
    `SELECT * FROM projects WHERE id = $1`,
    [id]
  )

  if (result.rows.length === 0) {
    return res.redirect('/myproject')
  }

  const project = result.rows[0]
  project.startDate = formatDate(project.created_at)
  project.finishDate = formatDate(project.updated_at)

  res.render('editproject', { project })
}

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

async function updateProject(req, res) {
  const id = req.params.id
  
  const {
    projectName,
    startDate,
    finishDate,
    description,
    technologies
  } = req.body

  const oldProject = await db.query(
    `SELECT image FROM projects WHERE id = $1`,
    [id]
  )

  const imagePath = req.file
  ? `/uploads/${req.file.filename}`
  : oldProject.rows[0].image
  
  await db.query(`UPDATE projects 
    SET name = $1, 
    created_at = $2,
    updated_at = $3,
    description = $4,
    image = $5 
    WHERE id = $6`,
    [
      projectName,
      startDate,
      finishDate,
      description,
      imagePath,
      id
    ]
  );

  await db.query(`DELETE FROM project_technologies WHERE project_id = $1`, [id]);

  const techs = Array.isArray(technologies)
  ? technologies
  : [technologies]

  for (const tech of techs) {

    if (!tech) continue
    const techQuery = await db.query(`SELECT id FROM technologies WHERE technology = $1`, [tech]);

    if (techQuery.rows.length === 0) {
      console.log('Technology not found', tech)
      continue
    }

    const technologyId = techQuery.rows[0].id

    await db.query(`INSERT INTO project_technologies(project_id, technology_id, created_at) VALUES($1, $2, NOW())`, [id, technologyId])
  }
  
  res.redirect('/myproject')
};

async function deleteProject(req, res) {
  const id = req.params.id
  
  await db.query(`DELETE FROM project_technologies WHERE project_id =$1`, [id])

  await db.query(`DELETE FROM projects WHERE id = $1`, [id])
  
  res.redirect('/myproject')
};

function formatDate(date) {
  return new Date(date).toISOString().split('T')[0]
}

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});
