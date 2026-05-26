import express from "express"
import { createContact, deleteContact, getContacts } from "../controllers/contactController.js"


const route=express.Router()
//client
route.post("/message",createContact)

//admin
route.get("/viewall",getContacts)
route.delete("/delete/:id",deleteContact)

export default route