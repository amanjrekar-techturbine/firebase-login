import {Request, Response, NextFunction} from "express";
import admin from "../config/firebase.config.js";

let firebaseAuth = async (req : Request, res : Response, next : NextFunction) => {

    try {

        let authorizationHeader = req.headers["authorization"];

        if (!authorizationHeader || !authorizationHeader.startsWith("Bearer ")) {
            return res.status(401).json({message : "Unauthorized user"});
        }

        let token = authorizationHeader.slice(7);

        const decodedToken = await admin.auth().verifyIdToken(token);           // Important 

        console.log(decodedToken);

        next();
    } catch (error) {
        console.log(error.message)
        return res.status(401).json({message : "Unauthorized user"});
    }
}

export {
    firebaseAuth
}