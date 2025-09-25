# MCP GitHub Analytics Frontend

A modern React frontend for the MCP GitHub Analytics Assistant. This application provides a beautiful chat interface to interact with GitHub analytics data through the MCP (Model Context Protocol) backend.

## Features

- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS
- 💬 **Chat Interface**: Real-time chat with the GitHub Analytics Assistant
- 📝 **Markdown Support**: Rich text rendering with syntax highlighting
- 🔄 **Session Management**: User session tracking and management
- 📊 **GitHub Analytics**: Access to repositories, contributors, teams, and more
- 🚀 **Real-time Updates**: Live session information and status

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend MCP server running on port 4000

### Installation

1. Clone the repository and navigate to the frontend directory:
```bash
cd MCPfrontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp env.example .env
```

4. Update the `.env` file with your backend URL:
```env
REACT_APP_API_URL=http://localhost:4000
REACT_APP_API_TIMEOUT=30000
```

5. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API URL | `http://localhost:4000` |
| `REACT_APP_API_TIMEOUT` | API request timeout in ms | `30000` |

## Usage

### Chat Interface

- Type your questions in the input field at the bottom
- Press Enter to send, Shift+Enter for new lines
- The assistant will respond with GitHub analytics data
- All responses support markdown formatting

### Example Queries

- "Show me all repositories in hashiraio organization"
- "List contributors in PossibleWorks team"
- "Get statistics for tronexecutor repository"
- "Show pull requests for last week"
- "Calculate deployment frequency for user john_doe"

### Session Management

- Click on "Session Info" in the header to view session details
- Clear your session to start fresh
- View active users and server status

## Available Analytics

The assistant can help you with:

- **Organizations**: Statistics for hashiraio and PossibleWorks
- **Repositories**: Details, metrics, branches, and pull requests
- **Contributors**: Activity, pull request counts, and deployment frequency
- **Teams**: Performance insights and member statistics
- **Pull Requests**: Tracking, trends, and time-based analysis
- **Branches**: Development and production branch information

## Technology Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Markdown** for rich text rendering
- **React Syntax Highlighter** for code blocks
- **Lucide React** for icons
- **Custom hooks** for state management

## Development

### Project Structure

```
src/
├── components/          # React components
│   ├── ChatContainer.tsx
│   ├── ChatInput.tsx
│   ├── Header.tsx
│   ├── LoadingIndicator.tsx
│   ├── MarkdownRenderer.tsx
│   ├── MessageBubble.tsx
│   └── SessionInfo.tsx
├── hooks/              # Custom React hooks
│   └── useChat.ts
├── services/           # API services
│   └── api.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── App.tsx
├── index.tsx
└── index.css
```

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
