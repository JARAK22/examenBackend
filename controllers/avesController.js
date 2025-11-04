const { Ave } = require('../models');

const avesController = {
    async getAves(req, res) {
        try {
            const aves = await Ave.findAll();
            res.status(200).json(aves);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener las aves' });
        }
    },
    async getAve(req, res) {
        try {
            const ave = await Ave.findByPk(req.params.id);
            res.status(200).json(ave);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener la ave' });
        }
    },
    async createAve(req, res) {
        try {
            const ave = await Ave.create(req.body);
            res.status(201).json(ave);
        } catch (error) {
            res.status(500).json({ error: 'Error al crear la ave' });
        }
    },
    async updateAve(req, res) {
        try {
            const ave = await Ave.update(req.body, {
                where: {
                    id: req.params.id
                }
            });
            res.status(200).json(ave);
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar la ave' });
        }
    },
    async deleteAve(req, res) {
        try {
            const ave = await Ave.destroy({
                where: {
                    id: req.params.id
                }
            });
            res.status(200).json(ave);
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar la ave' });
        }
    },

    async conteoAvesLibres(req, res) {
        try {
            const aves = await Ave.count({
                where: {
                    estado: 'liberada'
                }
            });
            res.status(200).json(aves);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener el conteo de aves libres' });
        }
    }
};

module.exports = avesController;