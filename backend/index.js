const express = require("express");
const multer = require("multer");
const cors = require("cors");
const { v4: uuid } = require("uuid");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const DATA_FILE = "./data/images.json";

if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, uuid() + path.extname(file.originalname));
    },
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const allowed = ["image/jpeg", "image/png", "image/jpg"];
        cb(null, allowed.includes(file.mimetype));
    },
});

app.post("/api/upload", upload.single("image"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "Invalid file" });

    const images = JSON.parse(fs.readFileSync(DATA_FILE));
    const newImage = {
        id: uuid(),
        filename: req.file.filename,
        uploadedAt: new Date(),
    };

    images.push(newImage);
    fs.writeFileSync(DATA_FILE, JSON.stringify(images, null, 2));

    res.json(newImage);
});

app.get("/api/images", (req, res) => {
    const images = JSON.parse(fs.readFileSync(DATA_FILE));
    res.json(images);
});

app.listen(5000, () =>
    console.log("Backend running on http://localhost:5000")
);
