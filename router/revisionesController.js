const { Router } = require('express');
const revisionesController = require('../controllers/revisionesController');

const revisionesRouter = Router();

revisionesRouter.get('/revisiones', revisionesController.getRevisiones);
revisionesRouter.get('/revision/:id', revisionesController.getRevision);
revisionesRouter.post('/revisiones', revisionesController.createRevision);
revisionesRouter.put('/revision/:id', revisionesController.updateRevision);
revisionesRouter.delete('/revision/:id', revisionesController.deleteRevision);

module.exports = revisionesRouter;