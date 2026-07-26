const path = require("path");
const fs = require("fs");

const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const file = req.file;
    const fileName = `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`;
    
    // Define the path to the frontend public/uploads folder
    // Adjusting based on standard project structure
    const uploadDir = path.join(__dirname, "../../frontend/public/uploads");

    // Ensure directory exists (extra check)
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, fileName);

    // Write the buffer to the file system
    fs.writeFileSync(filePath, file.buffer);

    // Return the relative URL that the frontend can use
    const publicUrl = `/uploads/${fileName}`;

    res.json({ url: publicUrl });
  } catch (error) {
    console.error("Local upload error:", error);
    res.status(500).json({ message: "Failed to save file locally: " + error.message });
  }
};

module.exports = { uploadImage };
