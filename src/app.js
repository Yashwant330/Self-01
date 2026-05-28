import express from "express"
import NoteModel from "./models/notes.nodel";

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




export default app;