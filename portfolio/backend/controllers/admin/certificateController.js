const mongoose = require("mongoose");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Certificate = require("../../models/Certificate");
const { uploadFileToCloudinary, deleteFileFromCloudinary } = require("../../services/cloudinaryService");
const { logActivity } = require("../../services/activityLogService");

const getCertificates = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Certificates retrieved (connecting mode).", []);
  }

  try {
    const certificates = await Certificate.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
    return ApiResponse.success(res, "Certificates retrieved successfully.", certificates);
  } catch (err) {
    return ApiResponse.success(res, "Certificates retrieved (fallback mode).", []);
  }
});

const createCertificate = asyncHandler(async (req, res) => {
  const { title, issuer, issueDate, expiryDate, doesNotExpire, credentialId, verificationUrl, displayOrder } = req.body;

  if (!title || !issuer) {
    return ApiResponse.error(res, "Certificate title and issuer are required.", [], 400);
  }

  const certData = {
    title,
    issuer,
    issueDate: issueDate || null,
    expiryDate: doesNotExpire === "true" || doesNotExpire === true ? null : expiryDate,
    doesNotExpire: doesNotExpire === "true" || doesNotExpire === true,
    credentialId: credentialId || "",
    verificationUrl: verificationUrl || "",
    displayOrder: Number(displayOrder) || 0,
    isActive: true
  };

  if (req.file) {
    const uploadResult = await uploadFileToCloudinary(req.file.buffer, "portfolio/certificates", "image");
    certData.certificateImage = {
      url: uploadResult.url,
      publicId: uploadResult.publicId,
      altText: title
    };
  }

  const cert = await Certificate.create(certData);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "CREATE_CERTIFICATE",
    module: "certificates",
    entityType: "Certificate",
    entityId: cert._id,
    entityName: cert.title,
    req
  });

  return ApiResponse.success(res, "Certificate created successfully.", cert, 201);
});

const updateCertificate = asyncHandler(async (req, res) => {
  const cert = await Certificate.findById(req.params.id);
  if (!cert) return ApiResponse.error(res, "Certificate not found.", [], 404);

  const updateData = { ...req.body };
  if (updateData.doesNotExpire === "true" || updateData.doesNotExpire === true) {
    updateData.doesNotExpire = true;
    updateData.expiryDate = null;
  }

  if (req.file) {
    const uploadResult = await uploadFileToCloudinary(req.file.buffer, "portfolio/certificates", "image");
    if (cert.certificateImage?.publicId) {
      await deleteFileFromCloudinary(cert.certificateImage.publicId, "image");
    }
    updateData.certificateImage = {
      url: uploadResult.url,
      publicId: uploadResult.publicId,
      altText: updateData.title || cert.title
    };
  }

  const updated = await Certificate.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_CERTIFICATE",
    module: "certificates",
    entityType: "Certificate",
    entityId: updated._id,
    entityName: updated.title,
    req
  });

  return ApiResponse.success(res, "Certificate updated successfully.", updated);
});

const deleteCertificate = asyncHandler(async (req, res) => {
  const cert = await Certificate.findById(req.params.id);
  if (!cert) return ApiResponse.error(res, "Certificate not found.", [], 404);

  if (cert.certificateImage?.publicId) {
    await deleteFileFromCloudinary(cert.certificateImage.publicId, "image");
  }

  await cert.deleteOne();

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "DELETE_CERTIFICATE",
    module: "certificates",
    entityType: "Certificate",
    entityId: cert._id,
    entityName: cert.title,
    req
  });

  return ApiResponse.success(res, `Certificate '${cert.title}' deleted successfully.`);
});

module.exports = {
  getCertificates,
  createCertificate,
  updateCertificate,
  deleteCertificate
};
