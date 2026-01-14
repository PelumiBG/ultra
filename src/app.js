import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import { fileURLToPath } from 'node:url';
import path from 'path';
import { sequelize } from './config/db.js';
import userRoute from './routes/auth.route.js';
import chatRoute from './routes/message.route.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const ENV = process.env.NODE_ENV || 'development';

// Middleware
app.use(express.json());
app.use(cors({origin: "http://localhost:3000/"}));
app.use(helmet());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(ENV === 'development' ? 'dev' : 'combined'));

// Health Check Endpoint
app.get('/', (req, res) => { res.render('welcome', { message : "Welcome to ULTRA"});
});

// APP Routes endpoint
app.use('/auth', userRoute);
app.use('/api/chat', chatRoute);

// Start Server
const server = async () => {
    try{
        await sequelize.authenticate()
        console.log('Database connected successfully.');

        await sequelize.sync({alter: true});
        console.log('Database synchronized.');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT} in ${ENV} mode.`);
        });
    }catch(error){
        console.error('Unable to connect to the database:', error);
    }
};

server();   