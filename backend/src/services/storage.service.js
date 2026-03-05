const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC,
    privateKey: process.env.IMAGEKIT_PRIVATE,
    urlEndpoint: process.env.IMAGEKIT_URL

})

async function uploadFile(buffer) {
    const result = await imagekit.upload({
        file: buffer,
        fileName: "image.jpg"
    })
    return result;
}


module.exports = uploadFile;