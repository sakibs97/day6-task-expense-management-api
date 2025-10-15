# Expense Management API 💰
A robust and scalable Expense Management System built with NestJS and MongoDB. This API helps users track their expenses, categorize spending, and generate financial reports.

# ✨ Features

- 📊 Expense Tracking: Add, view, and manage expenses with categories

- 🏷️ Category Management: Organize expenses with customizable categories

- 📈 Financial Reports: Generate monthly summaries and category-wise analytics

- 🔍 Advanced Filtering: Filter expenses by date, category, and time periods

- 🔄 Soft Delete: Safely archive data without permanent deletion

- 📄 Pagination: Efficient data handling with paginated responses

- ✅ Input Validation: Comprehensive request validation and error handling

- 🎯 RESTful API: Clean and consistent API design

# 🚀 Quick Start

## Installation

1. Clone the repository
```bash
git clone https://github.com/your-username/expense-management-api.git
cd expense-management-api
```
2. Install dependencies
```bash
npm install
```
3. Environment Configuration
Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/expense-management
PORT=3000
```
4. Start the application
```bash
# Development mode
npm run start:dev

# Production build
npm run build
npm run start:prod
```
The API will be available at `http://localhost:3000/api`

# 📚 API Documentation

## Base URL
```text
http://localhost:3000/api
```

## Categories Endpoints

Create Category
```http
POST /categories
Content-Type: application/json

{
  "name": "Food & Dining"
}
```
Get All Categories
```http
GET /categories
```

## Expenses Endpoints
Create Expense
```http
POST /expenses
Content-Type: application/json

{
  "title": "Lunch at Restaurant",
  "amount": 25.50,
  "categoryId": "507f1f77bcf86cd799439011",
  "date": "2024-01-15",
  "note": "Business lunch with client"
}
```
Get Expenses with Filters
```http
GET /expenses?page=1&limit=10&month=1&year=2024&categoryId=507f1f77bcf86cd799439011
```

Query Parameters:

- page (optional): Page number (default: 1)

- limit (optional): Items per page (default: 10)

- month (optional): Filter by month (1-12)

- year (optional): Filter by year

- categoryId (optional): Filter by category ID

## Reports Endpoints
Get Monthly Summary
```http
GET /reports/summary?month=1&year=2024
```

# 🏗️ Project Structure
```text
src/
├── main.ts                      # Application entry point
├── app.module.ts               # Root module
├── common/                     # Shared utilities
│   ├── dto/
│   │   └── pagination.dto.ts   # Pagination data transfer object
│   └── interfaces/
│       └── response-payload.interface.ts  # Standard response format
├── category/                   # Category module
│   ├── category.module.ts
│   ├── category.controller.ts
│   ├── category.service.ts
│   ├── dto/
│   │   └── create-category.dto.ts
│   ├── interfaces/
│   │   └── category.interface.ts
│   └── schemas/
│       └── category.schema.ts
├── expense/                    # Expense module
│   ├── expense.module.ts
│   ├── expense.controller.ts
│   ├── expense.service.ts
│   ├── dto/
│   │   ├── create-expense.dto.ts
│   │   └── expense-filter.dto.ts
│   ├── interfaces/
│   │   └── expense.interface.ts
│   └── schemas/
│       └── expense.schema.ts
└── reports/                    # Reports module
    ├── reports.module.ts
    ├── reports.controller.ts
    ├── reports.service.ts
    └── dto/
        └── summary-filter.dto.ts
```

# 🎯 Response Format

All API responses follow a consistent format:
Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... },
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```
Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "Bad Request",
  "statusCode": 400
}
```

# Database Schema

## Category Schema
```typescript
{
  name: string;        // Category name (unique)
  slug: string;        // URL-friendly slug (unique)
  isDeleted: boolean;  // Soft delete flag
  createdAt: Date;     // Creation timestamp
  updatedAt: Date;     // Last update timestamp
}
```
Expense Schema
```typescript
{
  title: string;           // Expense description
  amount: number;          // Expense amount
  categoryId: ObjectId;    // Reference to category
  date: Date;              // Expense date
  note?: string;           // Optional notes
  isDeleted: boolean;      // Soft delete flag
  createdAt: Date;         // Creation timestamp
  updatedAt: Date;         // Last update timestamp
}
```
# 🛠️ Development

## Available Scripts
```bash
# Development with hot-reload
npm run start:dev

# Production build
npm run build

# Production start
npm run start:prod

# Lint code
npm run lint

# Run tests
npm test
```
## Code Style
This project uses:

- ESLint for code linting

- Prettier for code formatting

- TypeScript for type safety

# 📊 Example Usage

1. Setting Up Categories
```bash
# Create food category
curl -X POST http://localhost:3000/api/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Food & Dining"}'

# Create transportation category  
curl -X POST http://localhost:3000/api/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Transportation"}'
```
2. Adding Expenses
```bash
# Add a food expense
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Groceries",
    "amount": 85.30,
    "categoryId": "CATEGORY_ID_HERE",
    "date": "2024-01-10",
    "note": "Weekly grocery shopping"
  }'
```
3. Generating Reports
```bash
# Get January 2024 summary
curl "http://localhost:3000/api/reports/summary?month=1&year=2024"
```
# 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository

2. Create a feature branch (git checkout -b feature/amazing-feature)

3. Commit your changes (git commit -m 'Add some amazing feature')

4. Push to the branch (git push origin feature/amazing-feature)

4. Open a Pull Request

# Development Guidelines
- Write clear commit messages

- Add tests for new features

- Update documentation accordingly

- Follow the existing code style


## 👤 Author

**[Sakib Hossain](https://github.com/sakibs97)**  
