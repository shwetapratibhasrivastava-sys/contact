import express from "express"
import { createContact, getContacts } from "../controllers/contactController.js"


const route=express.Router()

route.post("/message",createContact)
route.get("/viewall",getContacts)

export default route