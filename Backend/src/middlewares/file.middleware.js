const multer = require('multer');

const upload = multer({
    storage: multer.memoryStorage(),  //Need to temporarily store the file in memory for processing. so using multer storage memory storage
     limits: {
        fileSize: 5 * 1024 * 1024 // Limit file size to 5MB
    },
}
);

module.exports = upload;    
