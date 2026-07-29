const ContentRevision = require("../models/ContentRevision");

const createRevision = async ({ contentType, contentId, snapshot, changedBy, changeSummary = "" }) => {
  try {
    const lastRevision = await ContentRevision.findOne({ contentType, contentId }).sort({ version: -1 });
    const nextVersion = lastRevision ? lastRevision.version + 1 : 1;

    // Clean snapshot sensitive properties before saving
    const cleanSnapshot = JSON.parse(JSON.stringify(snapshot));
    delete cleanSnapshot.password;
    delete cleanSnapshot.token;

    const revision = await ContentRevision.create({
      contentType,
      contentId,
      version: nextVersion,
      snapshot: cleanSnapshot,
      changedBy,
      changeSummary
    });

    return revision;
  } catch (error) {
    console.error("Failed to create content revision:", error);
    return null;
  }
};

const getRevisions = async (contentType, contentId) => {
  return await ContentRevision.find({ contentType, contentId })
    .sort({ version: -1 })
    .populate("changedBy", "name email")
    .lean();
};

module.exports = {
  createRevision,
  getRevisions
};
