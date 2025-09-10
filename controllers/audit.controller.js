import AuditLog from '../models/auditLog.model.js'

export const getLogs = async (req, res) => {
  try {
    const { fileId } = req.params;
    if(!fileId){
      return res.status(400).json({message: 'File Id required'})
    }

    const logs = await AuditLog.find({ file: fileId })
      .populate("user", "email")
      .populate("shareLink", "_id");
    if (logs.length === 0) {
      return res.status(404).json({ message: "No logs found" });
    }
    res.status(200).json({ message: "File logs are: ", logs });
  } catch (error) {
    console.error("Error while fetching file logs", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
