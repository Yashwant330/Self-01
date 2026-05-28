import express from "express"
import NoteModel from "./models/notes.nodel.js";

const app =express();
app.use(express.json())

/**
 * @Route /api/post/notes
 * @Description add new route and description
 * @access Public
 */

app.post('/api/post/notes',async(req,res)=>{

    const{title,description}=req.body

    if(!title)
    {
        return res.status(400).json({
            Error:"Tilte is required"
        })
    }

    
    if(!description)
    {
        return res.status(400).json({
            Error:"Description is required"
        })
    }

 //Validation

 if(title.trim().length<3)
    {return res.status(400).json({
        Error:"Title must be at least 3 characters"
    })
    }

 if(description.trim().length<3)
    {return res.status(400).json({
        Error:"description must be at least 3 characters"
    })
    }


   //If all valadation is correct
   
   
   const newNote = await NoteModel.create({title,description})

    return res.status(200).json({
        Message:"Note created  successfully",
        newNote,
    })




})


/**
 * @Route /api/post/notes
 * @Description Used to fetch notes
 * @access Public
 */


 app.get('/api/notes',async (req,res)=>{
    const notes = await NoteModel.find()

    return res.status(200).json({
        Message:"Note",notes
    })
})


/**
 * @Route /api/post/:id
 * @Description Used to update data
 * @access Public
 */

app.patch("/api/notes/:id",async(req,res)=>{

    const{id}=req.params;
    const{description}=req.body;

    if(!description)
    {
        return res.status(400).json({
            Error:"Description is required"
        })
    }

    if(description.trim().length<4)
    {
        return res.status(400).json({
            Error:"Length must be atleast 4 characters"
        })
    }

    const note =await NoteModel.findById(id);

    if(!note)
    {
        return res.status(404).json({
            Error:"note not found"
        })
    }

    note.description=description;
    await note.save()

   return res.status(200).json({
    Message:"Note updated successfully",note
   })

})


/**
 * @Route /api/post/delete
 * @description Used to delete api
 * @access Public
 */

app.delete("/api/notes/:id", async (req, res) => {
    const {id} = req.params

    const note =await NoteModel.findById(id)

    if(!note)
    {
        return res.status(404).json({
            Error:"Note not found"
        })
    }

    await NoteModel.findByIdAndDelete(id)

    return res.status(200).json({
        Message:"Note deleted successfully",
        note
    })


})


export default app;