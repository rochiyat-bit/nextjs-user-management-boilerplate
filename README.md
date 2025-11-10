# Next.js 14 User Management Boilerplate

A production-ready Next.js 14 boilerplate with TypeScript, authentication, and modern tech stack. Perfect for starting your next web application project.

## Features

- ⚡ **Next.js 14** - Latest version with App Router
- 🔐 **Authentication** - Complete auth system with login/register
- 📝 **CRUD Operations** - Full todo management example
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🧩 **shadcn/ui** - Beautiful, accessible UI components
- 🔒 **TypeScript** - Full type safety with strict mode
- ✅ **Form Validation** - React Hook Form + Zod schemas
- 🔄 **Data Fetching** - TanStack Query (React Query) v5
- 💾 **State Management** - Zustand for global state
- 🌐 **API Client** - Axios with interceptors
- 🌙 **Dark Mode** - Theme switching with next-themes
- 📱 **Responsive Design** - Mobile-first approach
- 🎯 **Protected Routes** - Route guards and auth checks
- 🔔 **Toast Notifications** - User feedback with Sonner

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router |
| **TypeScript** | Type-safe JavaScript |
| **Tailwind CSS** | Styling and design |
| **shadcn/ui** | UI component library |
| **React Hook Form** | Form management |
| **Zod** | Schema validation |
| **TanStack Query** | Server state management |
| **Zustand** | Client state management |
| **Axios** | HTTP client |
| **next-themes** | Theme management |
| **Lucide React** | Icon library |
| **Sonner** | Toast notifications |

## Project Structure

```
nextjs-user-management-boilerplate/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── (auth)/              # Auth routes group
│   │   │   ├── login/           # Login page
│   │   │   └── register/        # Register page
│   │   ├── (dashboard)/         # Protected dashboard routes
│   │   │   ├── todos/           # Todos CRUD
│   │   │   ├── profile/         # User profile
│   │   │   └── page.tsx         # Dashboard home
│   │   ├── api/                 # API routes
│   │   ├── globals.css          # Global styles
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Homepage
│   │   └── providers.tsx        # App providers
│   │
│   ├── components/              # React components
│   │   ├── ui/                  # shadcn/ui components
│   │   ├── layouts/             # Layout components
│   │   ├── forms/               # Form components
│   │   └── shared/              # Shared components
│   │
│   ├── features/                # Feature modules
│   │   ├── auth/                # Authentication feature
│   │   │   ├── components/      # Auth components
│   │   │   ├── hooks/           # Auth hooks
│   │   │   ├── services/        # Auth API services
│   │   │   ├── store/           # Auth state store
│   │   │   └── types/           # Auth types
│   │   └── todos/               # Todos feature
│   │       ├── components/      # Todo components
│   │       ├── hooks/           # Todo hooks
│   │       ├── services/        # Todo API services
│   │       └── types/           # Todo types
│   │
│   ├── lib/                     # Utility libraries
│   │   ├── api-client.ts        # Axios configuration
│   │   ├── query-client.ts      # React Query config
│   │   ├── utils.ts             # Helper functions
│   │   └── validations/         # Zod schemas
│   │
│   ├── hooks/                   # Custom React hooks
│   ├── types/                   # TypeScript types
│   └── config/                  # App configuration
│
├── public/                      # Static assets
├── .env.local.example          # Environment variables template
├── components.json             # shadcn/ui config
├── next.config.js              # Next.js config
├── tailwind.config.ts          # Tailwind config
├── tsconfig.json               # TypeScript config
└── package.json                # Dependencies
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/nextjs-user-management-boilerplate.git
cd nextjs-user-management-boilerplate
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your configuration:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_URL=http://localhost:3001
NODE_ENV=development
```

4. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Credentials

For testing the authentication flow:

- **Email:** admin@example.com
- **Password:** password123

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## Key Features Explained

### Authentication System

The boilerplate includes a complete authentication system:

- **Login/Register pages** with form validation
- **Protected routes** using AuthGuard component
- **Token management** with localStorage
- **Persistent auth state** with Zustand
- **Auto logout** on token expiration
- **Mock authentication** (replace with real API)

```typescript
// Example: Using auth in a component
const { user, isAuthenticated, logout } = useAuth();
```

### CRUD Operations

Full CRUD implementation for todos:

- **Create** - Add new todos with validation
- **Read** - List and view todos with filters
- **Update** - Edit existing todos
- **Delete** - Remove todos with confirmation

### Form Management

Type-safe forms with React Hook Form and Zod:

```typescript
const form = useForm<LoginFormData>({
  resolver: zodResolver(loginSchema),
  defaultValues: { email: "", password: "" },
});
```

### Data Fetching

Server state management with React Query:

```typescript
// Fetching data
const { data, isLoading } = useTodos(filters);

// Mutations
const createTodo = useCreateTodo();
createTodo.mutate(data);
```

### State Management

Global state with Zustand:

```typescript
const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setAuth: (user, token) => set({ user, token }),
  clearAuth: () => set({ user: null, token: null }),
}));
```

### API Integration

Configured Axios client with interceptors:

```typescript
// Automatic token injection
// Error handling and retries
// Request/response logging
```

## UI Components

The project uses shadcn/ui components:

- Button, Input, Label, Card
- Dialog, Dropdown Menu, Select
- Table, Tabs, Badge
- Avatar, Skeleton
- Toast notifications

## Styling

Tailwind CSS with custom configuration:

- CSS variables for theming
- Dark mode support
- Custom color palette
- Responsive utilities

## Type Safety

Full TypeScript coverage:

- Strict mode enabled
- No `any` types
- Zod runtime validation
- Type inference from schemas

## Best Practices

- ✅ Component composition
- ✅ Custom hooks for reusability
- ✅ Feature-based folder structure
- ✅ Separation of concerns
- ✅ Error boundaries
- ✅ Loading states
- ✅ Optimistic updates
- ✅ Clean code principles

## Customization

### Changing Theme Colors

Edit `tailwind.config.ts` and `src/app/globals.css` to customize colors.

### Adding New Features

1. Create a new feature folder in `src/features/`
2. Add services, hooks, components, and types
3. Create routes in `src/app/`
4. Update navigation in `src/components/layouts/sidebar.tsx`

### Integrating Real API

Replace mock services in:
- `src/features/auth/services/auth.service.ts`
- `src/features/todos/services/todos.service.ts`

Update the `apiClient` in `src/lib/api-client.ts` with your API URL.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Configure environment variables
4. Deploy

### Other Platforms

Build the project:

```bash
npm run build
```

The output will be in the `.next` folder. Follow your platform's deployment guide for Next.js applications.

## Environment Variables

Required environment variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | API base URL | `http://localhost:3000/api` |
| `NEXT_PUBLIC_APP_URL` | App URL | `http://localhost:3001` |
| `NODE_ENV` | Environment | `development` or `production` |

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For issues and questions:
- Open an issue on GitHub
- Contact: your-email@example.com

## Acknowledgments

- [Next.js](https://nextjs.org/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TanStack Query](https://tanstack.com/query)
- [Zustand](https://github.com/pmndrs/zustand)

---

Built with ❤️ using Next.js 14 and TypeScript
