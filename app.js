const yargs = require('yargs');
const { hideBin } = require('yargs/helpers');

const notes = require('./note.js');

// Configure yargs to handle commands
yargs(hideBin(process.argv))
  .command({
    command: 'add',
    describe: 'Add a new note',
    builder: {
      title: {
        describe: 'Note title',
        demandOption: true,
        type: 'string'
        },
        body: {
            describe: 'Note body',
            demandOption: true,
            type: 'string'
        }
    },
    handler: (argv) => {
      notes.addNotes(argv.title, argv.body);
        console.log(`Note added: ${argv.title} with body: ${argv.body}`);
    }
  })
  .command({
    command:'remove',
    describe: "remove a note",
    builder:{
      title: {
        describe: 'Note title',
        demandOption: true,
        type: 'string'
        },
    },
    handler:(agrv)=>{
      notes.removeNote(agrv.title)
    }

  })
  .command({
    command:'getNotes',
    describe: "remove a note",
    handler:()=>{
      notes.getNotes()
    }
})
.command({
  command:'getSingleNote',
  describe: "remove a note",
  builder:{
    title: {
      describe: 'Note title',
      demandOption: true,
      type: 'string'
      },
  },
  handler:(agrv)=>{
    notes.getSingleNote(agrv.title)
  }

})

  .parse();
 

