# App Directory Structure

This project now uses an app directory structure similar to Next.js App Router, providing better organization and maintainability for the HR Manager application.

## Directory Structure

```
src/app/
├── (auth)/                    # Auth route group
│   ├── layout.tsx            # Auth layout wrapper
│   ├── sign-in/
│   │   └── page.tsx          # Sign-in page component
│   └── sign-up/
│       └── page.tsx          # Sign-up page component
├── (dashboard)/              # Dashboard route group  
│   ├── layout.tsx           # Dashboard layout wrapper
│   ├── page.tsx             # Main dashboard page
│   ├── users/
│   │   └── page.tsx         # Users management page
│   └── tasks/
│       └── page.tsx         # Tasks management page
├── components/              # App-specific components
├── layout/                  # Shared layout components
│   ├── root-layout.tsx      # Root application layout
│   ├── authenticated-layout.tsx  # Authenticated pages layout
│   └── auth-layout.tsx      # Authentication pages layout
├── routes/                  # Route definitions
│   ├── __root.tsx          # Root route configuration
│   └── _authenticated/     # Authenticated route definitions
├── router.tsx              # Router configuration
├── index.ts               # Export definitions
└── README.md              # This file
```

## Key Features

### 🗂️ **Route Groups**
- `(auth)` - Authentication related pages (sign-in, sign-up)
- `(dashboard)` - Main application pages (dashboard, users, tasks)

Route groups use parentheses `()` to organize routes without affecting the URL structure.

### 📄 **Page Components**
- Each `page.tsx` file represents a route endpoint
- Clean separation of concerns with focused components
- Reusable and maintainable code structure

### 🎨 **Layout System**
- **Root Layout**: Base layout with providers and global components
- **Auth Layout**: Specialized layout for authentication pages
- **Authenticated Layout**: Layout for logged-in users with sidebar and navigation

### 🧭 **Router Configuration**
- Centralized router setup in `router.tsx`
- Type-safe routing with TanStack Router
- App directory aware routing system

## Usage

### Adding New Pages

1. **Create a new directory** under the appropriate route group:
   ```
   src/app/(dashboard)/employees/
   ```

2. **Add a page component**:
   ```tsx
   // src/app/(dashboard)/employees/page.tsx
   import EmployeesComponent from '@/features/employees'
   
   export default function EmployeesPage() {
     return <EmployeesComponent />
   }
   ```

3. **Create route definition**:
   ```tsx
   // src/app/routes/_authenticated/employees.tsx
   import { createFileRoute } from '@tanstack/react-router'
   import { EmployeesPage } from '@/app'
   
   export const Route = createFileRoute('/_authenticated/employees/')({
     component: EmployeesPage,
   })
   ```

4. **Export from index**:
   ```tsx
   // src/app/index.ts
   export { default as EmployeesPage } from './(dashboard)/employees/page'
   ```

### Creating Custom Layouts

1. **Create layout component**:
   ```tsx
   // src/app/layout/custom-layout.tsx
   interface CustomLayoutProps {
     children: React.ReactNode
   }
   
   export function CustomLayout({ children }: CustomLayoutProps) {
     return (
       <div className="custom-layout">
         {children}
       </div>
     )
   }
   ```

2. **Use in route group**:
   ```tsx
   // src/app/(custom)/layout.tsx
   import { CustomLayout } from '@/app/layout/custom-layout'
   
   export default function CustomPageLayout({ children }) {
     return <CustomLayout>{children}</CustomLayout>
   }
   ```

## Benefits

### ✅ **Better Organization**
- Clear separation between different parts of the application
- Intuitive file structure that matches URL patterns
- Easier to locate and maintain specific features

### ✅ **Improved Maintainability**
- Modular layout system
- Reusable components and layouts
- Type-safe routing configuration

### ✅ **Enhanced Developer Experience**
- Predictable file organization
- Clear conventions for adding new features
- Better IDE support with structured imports

### ✅ **Scalability**
- Easy to add new route groups
- Flexible layout inheritance
- Clean separation of concerns

## Migration Notes

This structure maintains compatibility with the existing TanStack Router while providing a more organized approach to building and maintaining the HR Manager application.

The original `features/` directory continues to contain the business logic and components, while the `app/` directory focuses on routing, layouts, and page composition. 