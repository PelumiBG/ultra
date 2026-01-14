import { transporter } from "../services/email.service.js";
import ejs from 'ejs';
import {fileURLToPath} from "url";
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const sendAccountRegisterEmail = async(email, username) => {
    try{
        const templatePath = path.join(__dirname, '../view/email/ultra.ejs');

        const html = await ejs.renderFile(templatePath, {username});
        await transporter.sendMail({
            from: `ULTRA <${process.env.EMAIL_FROM}>`,
            to: email,
            subject: `Welcome To ULTRA...`,
            html,
        })
    }catch(err){
        console.error("Error sending registration email:", err);
        throw new Error(err)
    }
};