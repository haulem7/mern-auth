import jwt from 'jsonwebtoken';

const userAuth = async  (req, res, next) => {

    const { token } = req.cookies;

    if(!token) {
        return res.json({ success: false, message: 'Not Authorized. Login Again'})
    }

    try {


        const tokeDecode = jwt.verify(token, process.env.JWT_SECRET);

        if(tokeDecode.id){
            req.body.userId = tokeDecode.id
        } else {
            return res.json({ success: false, message: "Not Authorized. Login Again"});
        }

        next();
    } catch(error) {
        res.json({success: false, message: error.message});
    }
}


export default userAuth;