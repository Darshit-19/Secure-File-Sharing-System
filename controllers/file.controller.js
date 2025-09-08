import File from "../models/file.model.js";
import path from "path";
import fs from "fs";
import bcrypt from "bcryptjs";

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const { expiryHours, password } = req.body;

    // Hash password if provided
    let passwordHash;
    if (password) {
      passwordHash = await bcrypt.hash(password, 10);
    }

    // Calculate expiry timestamp
    const expiresAt = expiryHours
      ? new Date(Date.now() + expiryHours * 60 * 60 * 1000)
      : new Date(Date.now() + 24 * 60 * 60 * 1000); // default 24h

    const file = await File.create({
      fileName: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      owner: req.user.id,
      expiresAt,
      passwordHash,
    });

    res.status(201).json({
      message: "File uploaded successfully",
      file: {
        fileName: file.fileName,
        size: file.size,
        mimeType: file.mimeType,
      },
      downloadLink: `${process.env.BASE_URL}/api/file/download/${file._id}`,
      expiresAt,
      passwordProtected: !!password,
    });
  } catch (error) {
    console.log("Error while uploading file: ", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const downloadFile = async (req, res) => {
  try {
    const { fileId } = req.params;
    const { password } = req.body; // optional, required if file is password-protected

    const file = await File.findById(fileId).select('+passwordHash');
    if (!file) return res.status(404).json({ message: "File not found" });

    // Check expiry
    if (file.expiresAt && new Date() > file.expiresAt) {
      return res.status(410).json({ message: "Link expired" });
    }

    // Check password if protected
    if (file.passwordHash) {
      if (!password) {
        return res.status(401).json({ message: "Password required" });
      }
      const isMatch = await bcrypt.compare(password, file.passwordHash);
      if (!isMatch) {
        return res.status(401).json({ message: "Incorrect password" });
      }
    }

    // Serve file
    const filePath = path.join(process.cwd(), "uploads", file.fileName);

    res.download(filePath, file.originalName, (err) => {
      if (err) {
        console.error("Download error:", err);
        res.status(500).json({ message: "Error downloading file" });
      }
    });
  } catch (error) {
    console.error("Download error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const myfiles = async (req, res) => {
  try {
    const userId = req.user.id;
    if (!userId) {
      return res.status(400).json({ message: "User id required" });
    }

    const files = await File.find({ owner: userId });

    if (files.length === 0) {
      return res.status(404).json({ message: "No files found for this user" });
    }

    // Add download link, expiry, and password protection info
    const filesWithExtras = files.map(f => ({
      _id: f._id,
      fileName: f.fileName,
      originalName: f.originalName,
      size: f.size,
      mimeType: f.mimeType,
      downloadLink: `${process.env.BASE_URL}/api/file/download/${f._id}`,
      expiresAt: f.expiresAt,
      passwordProtected: !!f.passwordHash,
      createdAt: f.createdAt
    }));

    res.status(200).json({ message: "Found your files", files: filesWithExtras });
  } catch (error) {
    console.error("Error while finding your files ", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};


export const deleteFile = async (req, res) => {
  try {
    const fileId = req.params.fileId;
    if (!fileId) return res.status(400).json({ message: "file id required" });

    const file = await File.findOne({ owner: req.user.id, _id: fileId });
    if (!file) return res.status(404).json({ message: "No file found" });

    const filePath = path.join(process.cwd(), 'uploads', file.fileName);

    fs.unlink(filePath, (err) => {
      if (err) console.error("Error deleting file from disk:", err);
    });

    await File.findByIdAndDelete(fileId);

    res.status(200).json({ message: "File deleted", file });
  } catch (error) {
    console.error("Error while deleting the file ", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

