class ImageRepository {
    constructor() {
        this.url = "https://api.unsplash.com"
        this.accessKey = "ACCESS_KEY" // access key here
    }

    async getImages(page, total) {
        const response = await fetch(`${this.url}/photos?page=${page}&per_page=${total}&client_id=${this.accessKey}`);
        const data = await response.json();
        return data;
    }
}

module.exports = ImageRepository;