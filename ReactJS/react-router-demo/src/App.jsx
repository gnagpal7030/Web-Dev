import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Link,
  useParams,
} from 'react-router-dom';

// 1. Shared Layout Component
function RootLayout() {
  return (
    <div>
      <nav style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/users/42">User 42</Link>
      </nav>
      <hr />
      {/* Child routes render here */}
      <Outlet />
    </div>
  );
}

// 2. Page Components
function Home() {
  return <h1>Home Page</h1>;
}

function About() {
  return <h1>About Page</h1>;
}

// Dynamic route reading URL parameters
function UserProfile() {
  const { userId } = useParams();
  return <h1>Viewing Profile for User #{userId}</h1>;
}

function NotFound() {
  return <h1>404 - Page Not Found</h1>;
}

// 3. Define the Router
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFound />, // Handles 404s and route errors
    children: [
      { index: true, element: <Home /> }, // Default route at '/'
      { path: 'about', element: <About /> },
      { path: 'users/:userId', element: <UserProfile /> },
    ],
  },
]);

// 4. Render the RouterProvider
export default function App() {
  return <RouterProvider router={router} />;
}
