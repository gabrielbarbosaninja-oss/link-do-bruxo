
const express = require("express");
const multer = require("multer");

const app = express();

const storage = multer.diskStorage({
destination: "uploads/",
filename: (req,file,cb)=>{
cb(null, Date.now() + "-" + file.originalname);
}
});

const upload = multer({storage});

app.post("/upload", upload.array("files"), (req,res)=>{

let links = req.files.map(file=>{
return "https://seusite.com/uploads/" + file.filename;
});

res.json(links);

});

app.use("/uploads", express.static("uploads"));

app.listen(3000, ()=>{
console.log("Servidor rodando na porta 3000");
});
