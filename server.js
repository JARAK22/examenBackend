const express = require('express');

// rutas
const avesRouter = require('./router/avesRouter');
const revisionesRouter = require('./router/revisionesController');


const app = express();
app.use(express.json());

// cors, son los permisos de acceso


app.use('/api', avesRouter);
app.use('/api', revisionesRouter);

app.listen(3000, () => {
  console.log('Server started on port 3000');
});