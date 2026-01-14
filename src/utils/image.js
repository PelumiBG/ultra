import multer from 'multer';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './src/upload'); // Folder to store uploaded files
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname); // Generate unique filename
    }
});

// Create multer instance with file size limit (10MB)
const upload = multer({ storage: storage, limits: { fileSize: 10 * 1024 * 1024 } });

export default upload;