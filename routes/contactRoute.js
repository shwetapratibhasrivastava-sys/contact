import express from "express"
import { createContact, deleteContact, getContacts } from "../controllers/contactController.js"


const route=express.Router()

route.post("/message",createContact)
route.get("/viewall",getContacts)
route.delete("/delete/:id",deleteContact)

export default route