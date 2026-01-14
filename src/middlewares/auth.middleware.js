import jwt from 'jsonwebtoken';
import User from '../model/user.model.js';

export const protectUser = async (req, res, next) => {
    let token;
    try{
        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            const user = await User.findOne({ where: {userId: decoded.userId}});

            if(!user){
                return res.status(404)
                .json({status: false,
                    message: "User Not found"
                })
            };

            req.user = user;
            return next();
        };
        
        return res.status(401).json({ status: false, message: " Token Not Detected" || error.message})
    }catch(error){
        return res.status(500)
        .json({ status: false,
            message: "Error Generating Token" || error
        })
    }
}