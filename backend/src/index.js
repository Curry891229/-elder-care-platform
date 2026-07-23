import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { initTables } from './db.js';
import nursingHomesRouter from './routes/nursingHomes.js';
import articlesRouter from './routes/articles.js';
import servicesRouter from './routes/services.js';
import coursesRouter from './routes/courses.js';
import brandsRouter from './routes/brands.js';
import statsRouter from './routes/stats.js';
import adminAuthRouter from './routes/admin/auth.js';
import adminNursingHomesRouter from './routes/admin/nursingHomes.js';
import adminArticlesRouter from './routes/admin/articles.js';
import adminServicesRouter from './routes/admin/services.js';
import adminCoursesRouter from './routes/admin/courses.js';
import adminBrandsRouter from './routes/admin/brands.js';
import uploadRouter from './routes/upload.js';
import ordersRouter from './routes/orders.js';
import productsRouter from './routes/products.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(join(__dirname, '..', 'uploads')));

app.use('/api/nursing-homes', nursingHomesRouter);
app.use('/api/articles', articlesRouter);
app.use('/api/services', servicesRouter);
app.use('/api/courses', coursesRouter);
app.use('/api/brands', brandsRouter);
app.use('/api/stats', statsRouter);

app.use('/api/admin/auth', adminAuthRouter);
app.use('/api/admin/nursing-homes', adminNursingHomesRouter);
app.use('/api/admin/articles', adminArticlesRouter);
app.use('/api/admin/services', adminServicesRouter);
app.use('/api/admin/courses', adminCoursesRouter);
app.use('/api/admin/brands', adminBrandsRouter);
app.use('/api/admin/upload', uploadRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/products', productsRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

initTables().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
