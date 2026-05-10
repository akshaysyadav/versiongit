const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bodyParser = require('body-parser');
const http = require('http');
const { Server } = require('socket.io');
const mainRouter = require('./routes/main.router');

const yargs = require('yargs');
const {hideBin} = require('yargs/helpers');

const dotenv = require("dotenv");
dotenv.config();

const { connectDB } = require('./config/db');

const { initRepo } = require('./controllers/init');
const { addRepo } = require('./controllers/add');
const { commitRepo } = require('./controllers/commit');
const { pushRepo } = require('./controllers/push');
const { pullRepo } = require('./controllers/pull');
const { revertRepo } = require('./controllers/revert');

yargs(hideBin(process.argv))
  .command("start", "Start new server", {}, startServer)
  .command(
    "init <repoID>",
    "Initialise a new repository",
    (yargs) => {
      yargs.positional("repoID", {
        describe: "Repository ID from the dashboard",
        type: "string",
      });
    },
    (argv) => {
      initRepo(argv.repoID);
    }
  )
  .command(
    "add <file>",
    "Add a file to the repository",
    (yargs) => {
      yargs.positional("file", {
        describe: "File to add to the staging area",
        type: "string",
      });
    },
    (argv) => {
      addRepo(argv.file);
    }
  )
  .command(
    "commit <message>",
    "Commit the staged files",
    (yargs) => {
      yargs.positional("message", {
        describe: "Commit message",
        type: "string",
      });
    },
    (argv) => {
      commitRepo(argv.message);
    }
  )
  .command("push", "Push commits to S3", {}, pushRepo)
  .command("pull", "Pull commits from S3", {}, pullRepo)
  .command(
    "revert <commitID>",
    "Revert to a specific commit",
    (yargs) => {
      yargs.positional("commitID", {
        describe: "Commit ID to revert to",
        type: "string",
      });
    },
    (argv) => {
      revertRepo(argv.commitID);
    }
  )
  .demandCommand(1, 'You need at least one command before moving on')
  .help().argv;

  async function startServer() {
    await connectDB();

    const app = express();
    const port = process.env.PORT || 3000;

    app.use(helmet());
    app.use(cors({ origin: '*' }));
    app.use(bodyParser.json());
    app.use(express.json());

    const limiter = rateLimit({
      windowMs: 15 * 60 * 1000, 
      max: 100, 
    });
    app.use(limiter);
    app.use('/', mainRouter);

    const httpServer = http.createServer(app);
    const io = new Server(httpServer, {
      cors: {
        origin: '*',
        methods: ['GET', 'POST']
      }
    });

    io.on('connection', (socket) => {
      socket.on('joinRepo', (repoID) => { 
        console.log(`User ${user} joined repository ${repoID}`);
        socket.join(repoID);
    });
  });


  
  httpServer.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
  
}  