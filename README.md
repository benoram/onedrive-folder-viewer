# OneDrive Folder Tree Viewer

A simple web application that authenticates with Microsoft OneDrive and displays all folders in a hierarchical tree view. When users click on a folder, the application shows the folder's unique ID from the OneDrive API response.

## Features

- 🔐 Secure OAuth 2.0 authentication with Microsoft Graph API
- 📁 Hierarchical tree view of OneDrive folders
- 🆔 View and copy folder IDs from the API
- 📱 Responsive design for desktop and mobile
- ⚡ Fast and lightweight React application

## Prerequisites

- Node.js 18+ and npm
- Azure AD application registration (see setup instructions below)

## Azure AD Setup

1. Go to the [Azure Portal](https://portal.azure.com)
2. Navigate to "Azure Active Directory" > "App registrations"
3. Click "New registration"
4. Configure your app:
   - Name: "OneDrive Folder Viewer"
   - Supported account types: "Accounts in any organizational directory and personal Microsoft accounts"
   - Redirect URI: "Single-page application (SPA)" with value `http://localhost:5173` for development
5. After registration, copy the "Application (client) ID"
6. In "API permissions", add Microsoft Graph permissions:
   - `Files.Read`
   - `Files.Read.All` (optional, for shared folders)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd onedrive-folder-viewer
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Add your Azure client ID to `.env`:
```
VITE_AZURE_CLIENT_ID=your_azure_app_client_id_here
```

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Build Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run unit tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Lint code
- `npm run lint:fix` - Fix linting issues
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run quality` - Run all quality checks (type-check, lint, format, test)

## Usage

1. Click "Sign in to OneDrive" to authenticate
2. Browse your folder structure in the tree view
3. Click the expand/collapse arrows (▶️/▼️) to navigate folders
4. Click on any folder name to view its details and ID
5. Use the "Copy" button to copy the folder ID to clipboard

## Architecture

- **Frontend**: React 18 with TypeScript
- **Authentication**: Microsoft Authentication Library (MSAL)
- **API**: Microsoft Graph API
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Testing**: Vitest + React Testing Library

## Security

- Access tokens are stored in sessionStorage
- All API calls use HTTPS
- Follows Microsoft's security best practices
- No sensitive data is stored permanently

## Contributing

1. Ensure all tests pass: `npm run test`
2. Check code quality: `npm run quality`
3. Build successfully: `npm run build`

## License

MIT License
