const fs = require('fs');
const path = require('path');
const ImageRepository = require('./repository');

class ImageService {
    constructor() {
        this.imageRepository = new ImageRepository();
    }

    async getImages() {
        const total_to_fetch = 50
        const page = 1
        const total_chunks = 5
        const chunk_size = Math.ceil(total_to_fetch / total_chunks)
        const chunks = new Array(total_chunks).fill(0).map((_, index) => index * chunk_size)
        let images = await Promise.all(chunks.map(async (_, index) => {
            const data = await this.imageRepository.getImages(page + index, chunk_size);
            const urls = data.map(item => item.links.download);
            const images = await Promise.all(urls.map(url => fetch(url).then(res => res.blob())));
            return images;
        }))
        images = images.flat()
        
        // Ensure images directory exists
        const imagesDir = path.join(__dirname, 'images');
        if (!fs.existsSync(imagesDir)) {
            fs.mkdirSync(imagesDir, { recursive: true });
        }
        
        const image_paths = images.map((image, index) => path.join(imagesDir, `image_${index}.png`));
        
        for (let i = 0; i < images.length; i++) {
            const image = images[i];
            const arrayBuffer = await image.arrayBuffer();
            const buffer = Buffer.from(arrayBuffer);
            fs.writeFileSync(image_paths[i], buffer);
        }
        return images;
    }
}

module.exports = ImageService;