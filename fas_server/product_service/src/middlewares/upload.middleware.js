import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = "./uploads";

// nếu chưa có folder thì tạo
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname.replace(/\s/g, "")),
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if ([".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error("Only images are allowed."), false);
  }
};

export const upload = multer({ storage, fileFilter });

export const removeImage = (file) => {
  if (file && file.filename) {
    const filePath = path.resolve("uploads", file.filename);
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error("❌ Failed to delete file:", err.message);
      } else {
        console.log("🗑️ Deleted temp file:", filePath);
      }
    });
  }
};
