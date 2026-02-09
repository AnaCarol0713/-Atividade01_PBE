import express from 'express';
import ProdutosRoutes from './routes/ProdutosRoutes.js';
import categoriasRoutes from './routes/categoriasRoutes.js';

const app = express();
app.use(express.json());

app.use("/categorias",categoriasRoutes);
// http://localhost:3000/categorias
app.use("/produtos", ProdutosRoutes);
// http://localhost:3000/produtos

export default app;