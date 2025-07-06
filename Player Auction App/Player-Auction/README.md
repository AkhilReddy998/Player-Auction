# Super Player Auction

A real-time player auction system built with React, Express, Socket.io, and MongoDB.

## Project Structure

```
super-player-auction/
├── client/                  # React + Vite Frontend
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── routes/         # Route definitions
│   │   └── utils/          # Utility functions
│   ├── main.tsx           # React entry point
│   ├── App.tsx            # Main App component
│   ├── index.html         # HTML template
│   ├── vite.config.ts     # Vite configuration
│   ├── tsconfig.json      # TypeScript config
│   └── package.json       # Client dependencies
│
├── server/                  # Express + TypeScript Backend
│   ├── controllers/        # Route controllers
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── models/            # Database models
│   ├── utils/             # Utility functions
│   ├── exports/           # Export utilities
│   ├── sockets/           # Socket.io handlers
│   ├── index.ts           # Express server
│   ├── server.ts          # Socket.io server
│   ├── tsconfig.json      # TypeScript config
│   └── package.json       # Server dependencies
│
├── postman/               # API documentation
│   └── super-auction.postman_collection.json
│
├── .github/workflows/     # CI/CD pipelines
│   └── deploy.yml
│
├── Dockerfile             # Docker configuration
├── docker-compose.yml     # Multi-container setup
└── README.md             # Project documentation
```

## Features

- Real-time bidding with Socket.io
- User authentication and authorization
- Player management system
- Live auction interface
- Responsive design
- RESTful API
- MongoDB database

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local or cloud)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd super-player-auction
```

2. Install dependencies:

```bash
# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

3. Set up environment variables:

```bash
# Copy example files
cp client/.env.example client/.env
cp server/.env.example server/.env

# Edit the .env files with your configuration
```

4. Start the development servers:

```bash
# Start the backend server (from server directory)
npm run dev

# Start the frontend (from client directory, in a new terminal)
npm run dev
```

### Docker Setup

To run the entire application with Docker:

```bash
docker-compose up --build
```

This will start:

- MongoDB on port 27017
- Backend API on port 8080
- Frontend on port 5173
- Socket.io server on port 5000

## API Endpoints

- `GET /` - API status
- `GET /health` - Health check
- Socket.io events for real-time bidding

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
