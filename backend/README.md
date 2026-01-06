# Image Gallery Backend

## Description
This is the backend service for the Image Gallery application.  
It provides REST APIs to upload images and fetch uploaded images.

## Features
- Upload image (jpg, jpeg, png)
- Store images locally
- Store image metadata (filename, upload time)
- Fetch list of uploaded images
- Basic error handling

## Tech Stack
- Node.js
- Express.js
- Multer
- File-based storage

## API Endpoints
- POST /api/upload → Upload an image
- GET /api/images → Fetch uploaded images

## Setup Instructions
1. Clone the repository
2. Run `npm install`
3. Create folders:
    - data/images.json
    - uploads/
4. Start server:
   ```bash
   node index.js
