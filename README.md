# DeFi Dashboard with Web3 Wallet Login

This project is a simple Next.js application that serves as a DeFi dashboard with a Web3 wallet login feature. It uses Alchemy's Account Abstraction SDK for smart wallet connectivity and MongoDB for the database.

## Prerequisites

- Node.js (v18 or later recommended)
- npm

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**
    Due to a peer dependency conflict between the latest version of Next.js (using React 19) and Alchemy's SDK (requiring React 18), you may need to use the `--legacy-peer-deps` flag during installation.
    ```bash
    npm install --legacy-peer-deps
    ```

## Configuration

Before running the application, you need to set up the necessary environment variables.

1.  **Create a `.env.local` file** in the root of the project.

2.  **Add the following variables** to the file, replacing the placeholder values with your actual credentials:
    ```
    NEXT_PUBLIC_ALCHEMY_API_KEY="YOUR_ALCHEMY_API_KEY"
    MONGODB_URI="YOUR_MONGODB_CONNECTION_STRING"
    ```
    -   `NEXT_PUBLIC_ALCHEMY_API_KEY`: Your API key from Alchemy for the Sepolia network.
    -   `MONGODB_URI`: Your connection string for the MongoDB database.

## Running the Application

Once the installation and configuration are complete, you can start the development server:

```bash
npm run dev
```

The application should now be running at `http://localhost:3000`.

## Known Issues

During the development of this project, a persistent issue was encountered where the `next` command was not found, preventing the application from being started or tested within the development environment. The steps outlined above are the standard procedure for running a Next.js application, but if you encounter the `next: not found` error, it may be related to an environment-specific problem with the `npm` installation. The code has been written to be correct, but it could not be verified due to this issue.