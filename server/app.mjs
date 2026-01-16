import express from 'express';
import path from 'path';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// config
if (process.env.NODE_ENV !== 'production') {
  import('dotenv').then(dotenv => dotenv.config({ path: 'server/config/.config.env' }));
}

app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const userModule = require('./routes/userRoute.js');
const productModule = require('./routes/productRoute.js');
const orderModule = require('./routes/orderRoute.js');
const paymentModule = require('./routes/paymentRoute.js');
const carModule = require('./routes/carRoute.js');

const user = userModule.default || userModule;
const product = productModule.default || productModule;
const order = orderModule.default || orderModule;
const payment = paymentModule.default || paymentModule;
const car = carModule.default || carModule;

app.use('/api/v1', user);
app.use('/api/v1', product);
app.use('/api/v1', order);
app.use('/api/v1', payment);
app.use('/api/v1', car);

// deployment
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '/frontend/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'frontend', 'build', 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send('Server is Running! 🚀');
  });
}

export default app;
