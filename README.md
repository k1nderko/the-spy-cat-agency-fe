# Spy Cat Agency - Frontend Dashboard

Frontend dashboard for managing spy cats. Built with Next.js, TypeScript, and TailwindCSS.

## 🚀 Quick Start

### Requirements

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd the-spy-cat-agency-fe
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Configure the API URL (optional):
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```
   
   If not set, it defaults to `http://localhost:8000`.

4. Make sure the backend is running on the configured port (default: 8000).

### Running the Application

**Development mode:**
```bash
npm run dev
# or
yarn dev
```

The application will be available at: `http://localhost:3000`

**Production build:**
```bash
npm run build
npm start
# or
yarn build
yarn start
```

## 📋 Features

### Spy Cats Management

- **List all spy cats** - View all registered spy cats with their details
- **Add new spy cat** - Create a new spy cat with:
  - Name
  - Years of Experience
  - Breed (validated against TheCatAPI)
  - Salary
- **Edit cat salary** - Update a spy cat's salary
- **Delete spy cat** - Remove a spy cat from the system (with confirmation)

### Error Handling

- Graceful error handling for API failures
- User-friendly error messages
- Validation feedback for form inputs
- Loading states during API calls

## 🏗️ Project Structure

```
the-spy-cat-agency-fe/
├── app/
│   ├── globals.css          # Global styles with TailwindCSS
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main dashboard page
├── components/
│   ├── CatForm.tsx          # Form for creating/editing cats
│   ├── CatList.tsx          # List component for displaying cats
│   └── ErrorMessage.tsx     # Error message display component
├── lib/
│   └── api.ts               # API client for backend communication
├── types/
│   └── cat.ts               # TypeScript interfaces for Cat data
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🔌 API Integration

The frontend communicates with the backend API through the `apiClient` in `lib/api.ts`. 

### API Endpoints Used

- `GET /cats/` - List all spy cats
- `GET /cats/{id}` - Get a single spy cat (not used in UI, but available)
- `POST /cats/` - Create a new spy cat
- `PATCH /cats/{id}` - Update a spy cat's salary
- `DELETE /cats/{id}` - Delete a spy cat

### API Client

The `ApiClient` class handles:
- Request/response formatting
- Error handling and parsing
- HTTP status code management
- JSON serialization/deserialization

## 🎨 Styling

The application uses **TailwindCSS** for styling, providing:
- Responsive design (mobile-friendly)
- Clean, modern UI
- Consistent color scheme
- Accessible components

## 🧪 Testing

To test the application:

1. Start the backend server (see backend README)
2. Start the frontend development server
3. Navigate to `http://localhost:3000`
4. Try creating, editing, and deleting spy cats

### Example Test Flow

1. **Create a cat:**
   - Fill in the form with valid data
   - Use a valid breed (e.g., "Persian", "Siamese", "Maine Coon")
   - Submit and verify the cat appears in the list

2. **Edit salary:**
   - Click "Edit" on any cat
   - Update the salary value
   - Submit and verify the change

3. **Delete a cat:**
   - Click "Delete" on a cat
   - Confirm the deletion
   - Verify the cat is removed from the list

4. **Error handling:**
   - Try creating a cat with an invalid breed
   - Verify an error message is displayed
   - Try deleting a cat with an active mission (if applicable)

## 🔧 Configuration

### Environment Variables

- `NEXT_PUBLIC_API_URL` - Backend API URL (default: `http://localhost:8000`)

### Build Configuration

The project uses:
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS framework
- **ESLint** - Code linting

## 📦 Dependencies

### Production Dependencies
- `next` - Next.js framework
- `react` - React library
- `react-dom` - React DOM renderer

### Development Dependencies
- `typescript` - TypeScript compiler
- `tailwindcss` - CSS framework
- `eslint` - Linting tool
- `@types/*` - TypeScript type definitions

## 🐛 Troubleshooting

### Common Issues

1. **API connection errors:**
   - Ensure the backend is running on the correct port
   - Check the `NEXT_PUBLIC_API_URL` environment variable
   - Verify CORS is enabled on the backend

2. **Build errors:**
   - Clear `.next` directory and rebuild
   - Ensure all dependencies are installed
   - Check Node.js version (requires 18+)

3. **Styling issues:**
   - Ensure TailwindCSS is properly configured
   - Check that `globals.css` is imported in `layout.tsx`

## 📝 Notes

- The frontend focuses solely on **Spy Cats CRUD** functionality as per requirements
- Missions/Targets management is not implemented in the frontend
- The UI is designed to be clean and functional with minimal styling
- All API errors are handled gracefully with user-friendly messages

## 📄 License

This project was created as part of a test assignment.

## 👤 Author

Created for Spy Cat Agency test assignment.
