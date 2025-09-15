const ImageService = require('./service');

class ImageController {
    constructor() {
        this.imageService = new ImageService();
    }

    async getImages(req, res) {
        const images = await this.imageService.getImages();
        return images;
    }
}

module.exports = ImageController;