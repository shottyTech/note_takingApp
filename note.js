const fs  = require('fs');



const addNotes = (title,body)=>{
    const notes = loadNotes();
    const duplicateNotes = notes.find((note) => note.title === title);

    if (duplicateNotes) {
        console.log('Note title already exists!');
        return;
    }
    if (!title || !body) {
        console.log('Title and body are required to add a note.');
        return;
    }
    if (typeof title !== 'string' || typeof body !== 'string') {
        console.log('Title and body must be strings.');
        return;
    }
    if (title.length === 0 || body.length === 0) {
        console.log('Title and body cannot be empty.');
        return; 
    }

    const note = {
        title: title,
        body: body
    };
    notes.push(note);
    saveNotes(notes);
    return note;
}  
const removeNote = (title)=>{
    const notes =loadNotes()
    const retainedNotes = notes.filter((note)=> note.title !== title)
    if(notes > retainedNotes){
        console.log('One note deleted')
        saveNotes(retainedNotes)
    }else{
        console.log('No note deleted')
    }
} 
const getNotes =()=>{
    const notes = loadNotes()
    notes.forEach(note => {
        if(!note){
            console.log('Note is not available')
        }else{
                console.log(note)
            }
    });
}

const getSingleNote =(title)=>{
    const notes = loadNotes()
    const note = notes.find(note => note.title === title)
    if(note){
        console.log(note)
    }else{
        console.log('note not found')
    }
}

const saveNotes = (notes) => {
    fs.writeFileSync('notes.json', JSON.stringify(notes));
}
const loadNotes = () => {
    try {
        const dataBuffer = fs.readFileSync('notes.json');
        return JSON.parse(dataBuffer.toString());
    } catch (e) {
        return [];
    }
}

module.exports = {
    addNotes,
    removeNote,
    getNotes,
    getSingleNote
}