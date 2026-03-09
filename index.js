import express from 'express';
import bodyParser from 'body-parser';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = 3000;  

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get('/', (req, res) => {
    res.render("index.ejs");
});

app.get('/home', (req, res) => {
    res.render("index.ejs");
});

app.get('/fashion', submitHandler);

app.get('/create', (req, res) => {
    res.render("create.ejs");
});

app.post('/create', createHandler);

app.get('/edit', (req, res) => {
    res.render("edit.ejs");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

function submitHandler(req, res) {
    res.render("fashion.ejs");
}
function createHandler(req, res) {
    //when i click on submit it shoulld add a new div 
    // with a new content to what we have on ground

    let content = req.body.name;
    $(".contentcont").append("<div class='p-2'>Flex item 4</div>");
}
