const pool = require(`../config/db`);

const createterrainVente = async (
    NumTitre,
    Surface,
    Prix,
    Localite,
    images
) => {
  const query = `INSERT INTO TerrainVente (NumTitre, Surface, Prix, Localite, images)   
                VALUES($1, $2, $3, $4, $5) RETURNING *`;
  const result = pool.query(query, [
    NumTitre,
    Surface,
    Prix,
    Localite,
    JSON.stringify(images)
  ]);
  return result;
};

const getAllterrainVente = async () => {
  const query = `SELECT * FROM TerrainVente `;
  const result = pool.query(query);
  return result;
};
  


module.exports = {
  createterrainVente,
  getAllterrainVente,
};
