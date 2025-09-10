# Secure File Sharing System

A secure file sharing system built with Node.js, Express, and MongoDB that allows users to upload, share, and manage files with authentication and password-protected sharing links.

## Features

- **User Authentication**: Secure user registration and login with JWT tokens
- **File Upload**: Upload files with metadata tracking (original name, size, MIME type)
- **File Management**: View, download, and delete your uploaded files
- **Secure Sharing**: Create password-protected shareable links with expiration
- **Role-based Access**: User and admin role support
- **File Security**: Files are stored securely with unique identifiers

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **File Upload**: Multer
- **Environment Variables**: dotenv

## Project Structure

```
├── config/
│   └── db.js                 # Database connection configuration
├── controllers/
│   ├── file.controller.js    # File operations (upload, download, delete)
│   ├── share.controller.js   # Share link management
│   └── user.controller.js    # User authentication (signup, login)
├── middleware/
│   ├── auth.middleware.js    # JWT authentication middleware
│   └── upload.middleware.js  # File upload middleware
├── models/
│   ├── file.model.js         # File schema
│   ├── share.model.js        # Share link schema
│   └── user.model.js         # User schema
├── routes/
│   ├── file.routes.js        # File-related API routes
│   ├── share.routes.js       # Share link API routes
│   └── user.routes.js        # User authentication routes
├── uploads/                  # Directory for uploaded files
├── server.js                 # Main application entry point
└── package.json              # Project dependencies and scripts
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd secure-file-sharing-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3001
   MONGO_URI=mongodb://localhost:27017/secure-file-sharing
   JWT_SECRET=your-jwt-secret-key
   ```

4. **Start the application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user

### File Management
- `POST /api/file/upload` - Upload a file (requires authentication)
- `GET /api/file/my` - Get user's uploaded files (requires authentication)
- `GET /api/file/download/:fileId` - Download a file
- `DELETE /api/file/delete/:fileId` - Delete a file (requires authentication)

### File Sharing
- `POST /api/share/:fileId` - Create a shareable link (requires authentication)
- `POST /api/share/:shareId` - Access a shared file

## Usage Examples

### User Registration
```bash
curl -X POST http://localhost:3001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### User Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### File Upload
```bash
curl -X POST http://localhost:3001/api/file/upload \
  -H "Authorization: Bearer <your-jwt-token>" \
  -F "file=@/path/to/your/file.pdf"
```

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: User passwords are hashed using bcryptjs
- **Protected Routes**: File operations require authentication
- **Unique File Names**: Files are stored with unique identifiers
- **Share Link Expiration**: Shareable links expire after 24 hours by default
- **Password-Protected Shares**: Optional password protection for shared files

## Database Models

### User Model
- `name`: User's full name
- `email`: Unique email address
- `password`: Hashed password
- `role`: User role (user/admin)

### File Model
- `fileName`: Unique file identifier
- `originalName`: Original file name
- `size`: File size in bytes
- `mimeType`: File MIME type
- `owner`: Reference to user who uploaded the file
- `uploadDate`: Upload timestamp

### Share Link Model
- `file`: Reference to the shared file
- `owner`: Reference to the file owner
- `passwordHash`: Optional password for accessing the share
- `expiresAt`: Link expiration date (24h default)
- `createdAt`: Share creation timestamp

## Development

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Running in Development Mode
```bash
npm run dev
```

This will start the server with nodemon for automatic restarts on file changes.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Support

For support or questions, please open an issue in the repository.
