import path from "path";

// Where uploaded photos are stored. On Hostinger, point UPLOAD_DIR at a folder
// OUTSIDE the app folder so redeploying the website never deletes your photos.
export const uploadDir = () => process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads");
