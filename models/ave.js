'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Ave extends Model {
    static associate(models) {
      // Una ave puede tener muchas revisiones veterinarias
      Ave.hasMany(models.RevisionVeterinaria, {
        foreignKey: 'aveId',
        as: 'revisiones',
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      });
    }
  }

  Ave.init({
    especie: {
      type: DataTypes.STRING,
      allowNull: false
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    fechaIngreso: {
      type: DataTypes.DATE,
      allowNull: false
    },
    estado: {
      type: DataTypes.ENUM('recuperación', 'estable', 'liberada'),
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Ave',
    tableName: 'Aves',
  });

  return Ave;
};
