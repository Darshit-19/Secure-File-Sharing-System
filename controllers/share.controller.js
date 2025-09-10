import ShareLink from '../models/share.model.js'
import File from '../models/file.model.js'
import bcrypt from 'bcryptjs';
import path from 'path'


export const createShareLink = async (req, res) => {
  try {
    const { fileId } = req.params;
    const { password, expiresIn } = req.body;

    const file = await File.findOne({ _id: fileId, owner: req.user.id });
    if (!file) {
      return res.status(404).json({ message: "File not found or not owned by you" });
    }

    let passwordHash = null;
    if (password) {
      passwordHash = await bcrypt.hash(password, 10);
    }

    const shareLink = await ShareLink.create({
      file: file._id,
      owner: req.user.id,
      passwordHash,
      expiresAt: expiresIn ? new Date(Date.now() + expiresIn * 1000) : undefined,
    });

    res.status(201).json({
      message: "Share link created",
      shareId: shareLink._id,
      link: `${process.env.BASE_URL}/api/share/${shareLink._id}`,
    });
  } catch (err) {
    console.error("Error creating share link:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};



export const accessShareLink = async (req, res) => {
  try {
    const { shareId } = req.params;
    const { password } = req.body; // optional, if password protected

    const share = await ShareLink.findById(shareId).populate("file");
    if (!share) return res.status(404).json({ message: "Share link not found" });

    if (share.expiresAt < new Date()) {
      return res.status(410).json({ message: "Link expired" });
    }

    if (share.passwordHash) {
      if (!password) {
        return res.status(401).json({ message: "Password required" });
      }
      const match = await bcrypt.compare(password, share.passwordHash);
      if (!match) {
        return res.status(401).json({ message: "Invalid password" });
      }
    }

    const filePath = path.join(process.cwd(), "uploads", share.file.fileName);
    res.download(filePath, share.file.originalName);
  } catch (err) {
    console.error("Error accessing share link:", err);
    res.status(500).json({ message: "Something went wrong" });
  }
};
