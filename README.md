# Employee Management System - Angular Edition

A modern, responsive employee management system built with **Angular 17**, **Bootstrap 5**, and RxJS.

## 📁 Project Structure

```
src/
├── app/                              # Angular application
│   ├── models/
│   │   └── employee.model.ts         # Employee interface
│   ├── services/
│   │   └── employee.service.ts       # API service with mock data
│   ├── components/
│   │   ├── employee-list.component.ts
│   │   ├── employee-list.component.html
│   │   └── employee-list.component.css
│   ├── app.component.ts              # Root component
│   ├── app.component.html
│   └── app.component.css
├── main.ts                           # Application bootstrap
├── index.html                        # Main HTML
└── styles.css                        # Global styles
dist/                                 # Built application (generated)
angular.json                          # Angular CLI configuration
tsconfig.json                         # TypeScript configuration
package.json                          # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (comes with Node.js)
- Angular CLI (installed globally)

### Installation

1. Navigate to project:
```bash
cd sample-projects
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server on port 4200:
```bash
npm start
# or
ng serve
```

The app will be available at **http://localhost:4200**

### Build for Production

```bash
npm run build
# or
ng build
```

Output will be in the `dist/` directory.

## ✨ Features

### Angular Framework Benefits
- ✅ **Reactive Programming**: RxJS Observables for async data handling
- ✅ **Component Architecture**: Reusable, standalone components
- ✅ **Dependency Injection**: Services are injected for better testing
- ✅ **Built-in Directives**: *ngIf, *ngFor, etc. for template logic
- ✅ **Two-way Binding**: Seamless data binding with Angular
- ✅ **Strong Typing**: Full TypeScript support with strict mode

### Application Features
- 📊 Display employee list with name, age, phone, and position
- 📱 Responsive design (desktop table, mobile cards)
- 🔄 Simulated API calls with 1-second delay using RxJS
- 🎨 Beautiful Bootstrap 5 styling
- 📞 Clickable phone numbers (tel: links)
- ⚠️ Error handling with user-friendly messages
- 🎯 XSS protection with Angular's sanitization

## 📚 API Service

### EmployeeService

```typescript
// Get all employees
this.employeeService.getAllEmployees().subscribe(employees => {
  console.log(employees);
});

// Get single employee by ID
this.employeeService.getEmployeeById(5).subscribe(employee => {
  console.log(employee);
});
```

### Employee Model

```typescript
interface Employee {
  id: number;
  name: string;
  age: number;
  phoneNumber: string;
  position: string;
}
```

## 🎨 Customization

### Adding More Employees
Edit `src/app/services/employee.service.ts` and add entries to the employees array.

### Styling
- Global styles: `src/styles.css`
- Component styles: Individual `.css` files for each component
- Bootstrap theme: Customizable via CSS variables

### API Delay
Modify `API_DELAY` in `employee.service.ts` to simulate different network speeds.

## 🔧 Angular Configuration

Key files:
- **angular.json** - Angular build and serve configuration
- **tsconfig.json** - TypeScript compiler options
- **tsconfig.app.json** - App-specific TypeScript configuration
- **tsconfig.base.json** - Base TypeScript configuration

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 📦 Dependencies

- **@angular/core** - Angular core framework
- **@angular/common** - Common Angular directives and pipes
- **@angular/forms** - Form handling
- **@angular/router** - Routing (pre-installed for future use)
- **rxjs** - Reactive programming library
- **bootstrap** - CSS framework
- **zone.js** - Angular zone management

## 📝 Future Enhancements

- [ ] Add routing for detail pages
- [ ] Connect to real REST API
- [ ] Implement add/edit/delete employees with forms
- [ ] Add search and filtering
- [ ] Authentication module
- [ ] Unit tests with Jasmine/Karma
- [ ] E2E tests with Cypress
- [ ] State management with NgRx or Akita
- [ ] Progressive Web App (PWA)
- [ ] Docker containerization

## 📄 License

MIT

## 👨‍💻 Author

Created as a sample project demonstrating Angular in web development.
