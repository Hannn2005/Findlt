import cloudinary from "../config/cloudinary.config.js";

export const streamUpload = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "findlt_items",
        transformation: [{ width: 1000, height: 1000, crop: "scale" }]
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    stream.end(buffer); 
  });
};