import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    title:"String",
    description:"String"
})

let NoteModel = mongoose.model('notes',noteSchema) 

export default NoteModel;