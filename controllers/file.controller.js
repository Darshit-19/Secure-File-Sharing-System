import File from "../models/file.model.js";
import path from "path";
import fs from "fs";
import AuditLog from "../models/auditLog.model.js";

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const file = await File.create({
      fileName: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      owner: req.user.id,
    });

    await AuditLog.create({
      file: file._id,
      user: req.user.id,
      ip: req.ip,
      action: "UPLOAD",
    });

    res.status(201).json({
      message: "File uploaded successfully",
      file: {
        fileName: file.fileName,
        size: file.size,
        mimeType: file.mimeType,
      },
      downloadLink: `${process.env.BASE_URL}/api/file/download/${file._id}`,
    });
  } catch (error) {
    console.log("Error while uploading file: ", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const downloadFile = async (req, res) => {
  try {
    const { fileId } = req.params;

    const file = await File.findById(fileId);
    if (!file) return res.status(404).json({ message: "File not found" });

    const filePath = path.join(process.cwd(), "uploads", file.fileName);

    res.download(filePath, file.originalName, async (err) => {
      if (err) {
        console.error("Download error:", err.message);
        res.status(500).json({ message: "Error downloading file" });
      }
      await AuditLog.create({
        file: file._id,
        user: req.user.id,
        ip: req.ip,
        action: "DOWNLOAD",
      });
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

    res.status(200).json({ message: "Found your files", files });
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

    const filePath = path.join(process.cwd(), "uploads", file.fileName);

    fs.unlink(filePath, (err) => {
      if (err) console.error("Error deleting file from disk:", err);
    });

    await AuditLog.create({
      file: file._id,
      user: req.user.id,
      ip: req.ip,
      action: "DELETE",
    });

    await File.findByIdAndDelete(fileId);

    res.status(200).json({ message: "File deleted", file });
  } catch (error) {
    console.error("Error while deleting the file ", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};
