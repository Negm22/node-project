const streamifier = require("streamifier")
const cloudinary = require("../config/cloudinary")

const uploadToCloudinary = (buffer) => {
    return new Promise((res,rej) => {
        const stream = cloudinary.uploader.upload_stream(
            {folder:"users"},
            (error,result) => {
                if(result) res(result)
                else rej(error)
            }
        )
        streamifier.createReadStream(buffer).pipe(stream)
    })
}

module.exports = uploadToCloudinary