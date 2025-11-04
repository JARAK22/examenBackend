const { Router } = require('express');
const avesController = require('../controllers/avesController');

const avesRouter = Router();

avesRouter.get('/aves', avesController.getAves);
avesRouter.get('/ave/:id', avesController.getAve);
avesRouter.post('/aves', avesController.createAve);
avesRouter.put('/ave/:id', avesController.updateAve);
avesRouter.delete('/ave/:id', avesController.deleteAve);
avesRouter.get('/conteo-aves-libres', avesController.conteoAvesLibres);

module.exports = avesRouter;