const { RevisionVeterinaria } = require('../models');

const revisionesController = {
    async getRevisiones(req, res) {
        try {
            const revisiones = await RevisionVeterinaria.findAll();
            return res.status(200).json(revisiones);
        } catch (error) {
            return res.status(500).json({ error: 'Error al obtener las revisiones' });
        }
    },
    async getRevision(req, res) {
        try {
            const revision = await RevisionVeterinaria.findByPk(req.params.id);
            return res.status(200).json(revision);
        } catch (error) {
            return res.status(500).json({ error: 'Error al obtener la revision' });
        }
    },
    async createRevision(req, res) {
        try {
            const revision = await RevisionVeterinaria.create(req.body);
            return res.status(201).json(revision);
        } catch (error) {
            return res.status(500).json({ error: 'Error al crear la revision' });
        }
    },
    async updateRevision(req, res) {
        try {
            const revision = await RevisionVeterinaria.update(req.body, {
                where: {
                    id: req.params.id
                }
            });
            return res.status(200).json(revision);
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar la revision' });
        }
    },
    async deleteRevision(req, res) {
        try {
            const revision = await RevisionVeterinaria.destroy({
                where: {
                    id: req.params.id
                }
            });
            res.status(200).json(revision);
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar la revision' });
        }
    },
};

module.exports = revisionesController;