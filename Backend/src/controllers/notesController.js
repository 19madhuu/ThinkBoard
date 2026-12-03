import Note from "../models/Note.js"

export async function getAllNotes (_, res) {
   try{
    const notes = await Note.find().sort({createdAt: -1}); //-1 will sort in desc. order (newest first)
    res.status(200).json(notes)

   } catch (error){
    console.error("Error in getAllNotes controller", error);

    res.status(500).json({message: "Internal server error"})
   }
}

export async function createNote (req, res) {

    try {
        const {title, content} = req.body
        const note = new Note({title, content})
        
        const saveNote = await note.save()
        res.status(201).json(saveNote);
    }catch (error){
        console.error("Error in craeteNote controller", error);
        res.status(500).json({message: "Internal server error"})
    }
   }

export async function updateNote (req, res) {
    try{
        const {title, content} = req.body
        console.log(req.body)
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id,
            { title, content },
            {
                new: true,
            }
        );
        
        if(!updatedNote) return res.status(404).json({message: "Note not found"});
        console.log(updatedNote);
        res.status(200).json(updatedNote);
    }catch (error){
        console.error("Error in updateNote controller", error);
        res.status(500).json({message: "Internal server error"})
    
    }
   }

export async function deleteNote (req, res) {
    try{
        const {title, content} = req.body

        const deleteNode = await Note.findByIdAndDelete(req.params.id,
            {title, content},
            {
                new : true,
            }
        );

        if (!deleteNode) return res.status(404).json({message: "Node not found"});

        res.status(200).json({message: "Note deleted successfully!"});
    }catch(error){
        console.error("Error in deleteNode Controller", error);
        res.status(500).json({message: "Internal server error!"});

    }

}

export async function getNodeById(req, res){
    try{
        const getNode = await Note.findById(req.params.id)

        if(!getNode) return res.status(404).json({message:"Node Not found!!"});

        res.status(200).json(getNode);
    }
    catch(error){
        console.error("Error in getNodeById Controller", error);
        res.status(500).json({message: "Internal server error!"});
    }
}