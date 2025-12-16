const express = require("express");
const sequelize = require("./conexion/database");
const Producto = require("./Modelos/Producto");
const cors = require("cors");
const { Sequelize } = require("sequelize");

const app = express();
app.use(cors());
app.use(express.json());

// Representar a través de un gráfico Lineal (Line Chart) el valor promedio de productos por
categoría
app.get("/reportes/promedio-por-categoria", async (req, res) => {
  try {
    const rows = await Producto.findAll({
      attributes: [
        ["categoryCode", "categoryCode"],
        [Sequelize.fn("AVG", Sequelize.col("value")), "promedio"],
      ],
      group: ["categoryCode"],
      order: [["categoryCode", "ASC"]],
      raw: true,
    });

    res.json({
      labels: rows.map((r) => r.categoryCode),
      data: rows.map((r) => Number(r.promedio)),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Ha ocurrido un error", error: error.message });
  }
});

// Representar a través de un gráfico de Pie Chart la cantidad de productos por marca
app.get("/reportes/cantidad-por-marca", async (req, res) => {
  try {
    const rows = await Producto.findAll({
      attributes: [
        ["brandCode", "brandCode"],
        [Sequelize.fn("COUNT", Sequelize.col("brandCode")), "cantidad"],
      ],
      group: ["brandCode"],
      order: [[Sequelize.literal("cantidad"), "DESC"]],
      raw: true,
    });

    res.json({
      labels: rows.map((r) => r.brandCode),
      data: rows.map((r) => Number(r.cantidad)),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Ha ocurrido un error", error: error.message });
  }
});

app.listen(5000, () => {
  console.log("aplicacion ejecutando en puerto 5000");
});
