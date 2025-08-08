# Tic Tac Toe React Project Guidelines

## Project Overview
This is a modern implementation of Tic Tac Toe using React, TypeScript, and Vite. The project emphasizes clean component architecture and modern UI design.

### Core Architecture
- **Component Structure**:
  - `App.tsx`: Main game logic and state management
  - `components/Board.tsx`: Game board rendering
  - `components/Square.tsx`: Individual square component
  
### Key Design Patterns
1. **State Management**
```typescript
// App.tsx pattern for game state
const [history, setHistory] = useState([Array(9).fill(null)]);
const [currentStep, setCurrentStep] = useState(0);
const [isXNext, setIsNext] = useState(true);
```

2. **Component Props**
```typescript
// Board.tsx interface pattern
interface BoardProps {
    squares: (string | null)[];
    onClick: (i: number) => void;
    winningLine: number[] | null;
}
```

## Development Workflow

### Setup and Running
1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

### Styling Conventions
- Uses CSS variables for theming in `App.css`
- Key color palette:
  ```css
  --primary-color: #6C63FF;
  --secondary-color: #FF6584;
  --background-color: #F8F9FD;
  ```
- Components use BEM-like class naming

### Type Safety
- All component props must be explicitly typed
- Use TypeScript interfaces for component props
- Avoid `any` types

## UI/UX Guidelines
1. **Interactive Elements**:
   - All clickable elements should have hover states
   - Use transitions for smooth interactions
   - Maintain consistent spacing using CSS variables

2. **Responsive Design**:
   - Mobile breakpoint at 480px
   - Use relative units (rem) for typography
   - Maintain touch-friendly tap targets (minimum 44px)

## Testing Considerations
- Test game logic functions separately from UI
- Ensure proper type checking for all game state changes
- Validate win conditions across different game scenarios

## Common Tasks
- Adding new game features: Extend the game state in `App.tsx`
- Modifying UI: Update styles in `App.css` using existing CSS variables
- Component updates: Follow existing prop interface patterns
