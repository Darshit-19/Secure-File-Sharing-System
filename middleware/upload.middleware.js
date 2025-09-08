import multer from 'multer';
import path from 'path'

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    // Get the file extension (e.g., .jpg, .pdf)
    const fileExtension = path.extname(file.originalname);
    // Generate a unique filename using a timestamp and a random number
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    // Combine the unique suffix and the original extension
    cb(null, `${file.fieldname}-${uniqueSuffix}${fileExtension}`);
  }
});

const limits = { fileSize: 100 * 1024 * 1024 }; // 100MB

const upload = multer({ storage, limits });

export default upload