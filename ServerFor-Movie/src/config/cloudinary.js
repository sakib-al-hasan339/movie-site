// require("dotenv").config();
// const cloudinary = require("cloudinary").v2;

// // const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
// //   process.env;

// // if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
// //   console.warn(
// //     "Cloudinary credentials missing. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env"
// //   );
// // }

// // console.log("cloudinary.js loaded");
// // console.log("Cloud Name =", process.env.CLOUDINARY_CLOUD_NAME);
// // console.log("API Key =", process.env.CLOUDINARY_API_KEY);

// cloudinary.config({
//   cloud_name: "dp10g9dv9",
//   api_key: 817629628849481,
//   api_secret: "k3xyf2U1Br0MqZi9kFUZEDEmt_o",
//   secure: true,
// });

// module.exports = cloudinary;






const cloudinary = require("cloudinary").v2;



const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "../../.env"),
});

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
  process.env;

if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  console.warn(
    "Cloudinary credentials missing. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env"
  );
}

console.log("cloudinary.js loaded");
console.log("Cloud Name =", process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key =", process.env.CLOUDINARY_API_KEY);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

module.exports = cloudinary;


  