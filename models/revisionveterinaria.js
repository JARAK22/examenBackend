'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class RevisionVeterinaria extends Model {
    static associate(models) {
      // Una revisión pertenece a un ave
      RevisionVeterinaria.belongsTo(models.Ave, {
        foreignKey: 'aveId',
        as: 'ave'
      });
    }
  }

  RevisionVeterinaria.init({
    aveId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    fecha: {
      type: DataTypes.DATE,
      allowNull: false
    },
    peso: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    observaciones: {
      type: DataTypes.TEXT
    }
  }, {
    sequelize,
    modelName: 'RevisionVeterinaria',
    tableName: 'RevisionesVeterinarias',
  });

  return RevisionVeterinaria;
};
