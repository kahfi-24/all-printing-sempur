// ALL PRINTING SEMPUR - Node.js Server
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Enable CORS and JSON
app.use(cors());
app.use(express.json());

// Create uploads folders
const uploadDir = path.join(__dirname, 'uploads');
const imgDir = path.join(uploadDir, 'images');
const fileDir = path.join(uploadDir, 'files');

fs.existsSync(uploadDir) || fs.mkdirSync(uploadDir);
fs.existsSync(imgDir) || fs.mkdirSync(imgDir);
fs.existsSync(fileDir) || fs.mkdirSync(fileDir);

// Storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if (file.fieldname === 'image') cb(null, imgDir);
        else cb(null, fileDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

// Template storage
let templates = [];

// API Routes
app.get('/api/templates', (req, res) => {
    res.json(templates);
});

app.delete('/api/templates/:id', (req, res) => {
    const id = parseInt(req.params.id);
    templates = templates.filter(t => t.id !== id);
    res.json({ success: true });
});

app.post('/api/upload', upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'file', maxCount: 1 }
]), (req, res) => {
    const template = {
        id: Date.now(),
        title: req.body.title || 'Untitled',
        category: req.body.category || 'banner',
        categoryLabel: req.body.categoryLabel || 'Banner',
        description: req.body.description || '',
        image: req.files['image'] ? req.files['image'][0].filename : '',
        file: req.files['file'] ? req.files['file'][0].filename : '',
        date: new Date().toISOString().split('T')[0]
    };
    templates.push(template);
    res.json({ success: true, template: template });
});

// Static files
app.use(express.static(__dirname));
app.use('/uploads', express.static(uploadDir));

// Root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start
app.listen(PORT, () => {
    console.log('Server running at http://localhost:' + PORT);
});

