# 2048 Game - Technical Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Project Structure](#project-structure)
3. [Algorithms Used](#algorithms-used)
4. [Architecture Decisions](#architecture-decisions)
5. [Installation & Usage](#installation--usage)

---

## Project Overview

This is a fully functional implementation of the popular 2048 puzzle game built with React, TypeScript, and Tailwind CSS. The game features a modern, responsive UI with smooth animations and configurable board sizes.

### Key Features
- **Configurable board sizes**: 4x4, 5x5, and 6x6 grids
- **Multiple control methods**: Arrow keys, WASD, and touch swipe gestures
- **Score tracking**: Current score and best score (persisted in localStorage)
- **Smooth animations**: Tile appearance and merge animations
- **Game state detection**: Win condition (reaching 2048) and game over detection
- **Responsive design**: Works on desktop and mobile devices

---

## Project Structure

```
src/
├── components/           # React components
│   ├── GameBoard.tsx    # Main game board with grid display
│   ├── GameOverlay.tsx  # Win/Game Over overlay
│   ├── ScoreBoard.tsx   # Score and best score display
│   └── Tile.tsx         # Individual tile component with animations
│
├── hooks/               # Custom React hooks
│   └── useGameControls.ts  # Keyboard and touch input handling
│
├── types/               # TypeScript type definitions
│   └── game.ts          # Game state, tile, and board types
│
├── utils/               # Core game logic
│   └── gameLogic.ts     # All game mechanics and algorithms
│
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.css            # Global styles and animations
```

### Component Descriptions

#### **GameBoard.tsx**
Renders the game grid with empty cell placeholders and positions tiles using absolute positioning for smooth animations.

#### **Tile.tsx**
Individual tile component that:
- Displays the tile value
- Applies color based on value
- Handles positioning and animations
- Supports scale-in animation for new tiles
- Supports pop animation for merged tiles

#### **ScoreBoard.tsx**
Displays the current score and best score in styled containers.

#### **GameOverlay.tsx**
Shows win or game over messages with a restart button when the game ends.

#### **useGameControls.ts**
Custom hook that:
- Listens for keyboard events (Arrow keys and WASD)
- Handles touch events for swipe gestures
- Calculates swipe direction based on touch delta
- Provides clean event handling with proper cleanup

---

## Algorithms Used

### 1. **Board Coordinate System**

Before explaining the algorithms, it's important to understand the coordinate system used:

```
Board Representation: 2D Array board[row][col]

Coordinate System:
- Origin (0,0) is at the TOP-LEFT corner
- Rows increase DOWNWARD (0 → size-1)
- Columns increase RIGHTWARD (0 → size-1)

Visual Example (4x4 board):

        col 0   col 1   col 2   col 3
      ┌───────┬───────┬───────┬───────┐
row 0 │ (0,0) │ (0,1) │ (0,2) │ (0,3) │ ← Top edge
      ├───────┼───────┼───────┼───────┤
row 1 │ (1,0) │ (1,1) │ (1,2) │ (1,3) │
      ├───────┼───────┼───────┼───────┤
row 2 │ (2,0) │ (2,1) │ (2,2) │ (2,3) │
      ├───────┼───────┼───────┼───────┤
row 3 │ (3,0) │ (3,1) │ (3,2) │ (3,3) │ ← Bottom edge
      └───────┴───────┴───────┴───────┘
        ↑                         ↑
    Left edge                Right edge

Direction Targets:
- LEFT:  Move towards col 0 (leftmost column)
- RIGHT: Move towards col 3 (rightmost column, size-1)
- UP:    Move towards row 0 (topmost row)
- DOWN:  Move towards row 3 (bottommost row, size-1)

Position Notation: position = { row, col }
Example: Top-left tile is at { row: 0, col: 0 }
         Bottom-right tile is at { row: 3, col: 3 }
```

### 2. **Direct Movement Algorithm (No Rotation)**

The core movement algorithm uses a direct approach with 4 separate functions, one for each direction. This eliminates the complexity and bugs associated with board rotation.

```
Algorithm: Direct Movement per Direction
Purpose: Handle each direction independently with clear, straightforward logic

Why This Approach:
- No complex rotation logic that can introduce position errors
- Each direction is self-contained and easy to understand
- Maintains correct tile positions throughout the movement
- Easier to debug and test
- Better performance (no rotation overhead)

Time Complexity: O(n²) where n is board size
Space Complexity: O(n²) for the new board
```

### 3. **Move Left Algorithm**

Slides and merges tiles to the left (towards column 0):

```
Algorithm: Move Left with Merge
Purpose: Slide and merge tiles to the left

Steps:
1. For each row (iterate from top to bottom):
   a. Collect all non-empty tiles from LEFT to RIGHT
   b. Initialize target column to 0 (leftmost position)

2. For each collected tile:
   a. Check if current tile can merge with next tile:
      - If values are equal:
        * Create merged tile at target column
        * Double the value
        * Add merged value to score
        * Skip next tile (i += 2)
        * Move target to next position (col++)

   b. If no merge:
      - Place tile at target column
      - Update tile position
      - Check if position changed (mark as moved)
      - Move target to next position (col++)

3. Return new board, score gained, and moved flag
```

**Detailed Example with Matrix:**

```
Initial State:
┌─────┬─────┬─────┬─────┐
│  2  │  -  │  2  │  4  │  row 0
├─────┼─────┼─────┼─────┤
│  -  │  4  │  -  │  4  │  row 1
├─────┼─────┼─────┼─────┤
│  2  │  2  │  2  │  -  │  row 2
├─────┼─────┼─────┼─────┤
│  8  │  -  │  -  │  8  │  row 3
└─────┴─────┴─────┴─────┘
 col0  col1  col2  col3

Processing Row by Row:

ROW 0: [2, -, 2, 4]
  Step 1: Collect non-empty tiles: [2, 2, 4]
  Step 2: Process tiles:
    - tiles[0]=2 and tiles[1]=2 → MERGE → place 4 at col 0, skip both, col becomes 1
    - tiles[2]=4 → NO MERGE → place 4 at col 1, col becomes 2
  Result: [4, 4, -, -]

ROW 1: [-, 4, -, 4]
  Step 1: Collect non-empty tiles: [4, 4]
  Step 2: Process tiles:
    - tiles[0]=4 and tiles[1]=4 → MERGE → place 8 at col 0, skip both, col becomes 1
  Result: [8, -, -, -]

ROW 2: [2, 2, 2, -]
  Step 1: Collect non-empty tiles: [2, 2, 2]
  Step 2: Process tiles:
    - tiles[0]=2 and tiles[1]=2 → MERGE → place 4 at col 0, skip both, col becomes 1
    - tiles[2]=2 → NO MERGE → place 2 at col 1, col becomes 2
  Result: [4, 2, -, -]

ROW 3: [8, -, -, 8]
  Step 1: Collect non-empty tiles: [8, 8]
  Step 2: Process tiles:
    - tiles[0]=8 and tiles[1]=8 → MERGE → place 16 at col 0, skip both, col becomes 1
  Result: [16, -, -, -]

Final State After Move Left:
┌─────┬─────┬─────┬─────┐
│  4  │  4  │  -  │  -  │  row 0
├─────┼─────┼─────┼─────┤
│  8  │  -  │  -  │  -  │  row 1
├─────┼─────┼─────┼─────┤
│  4  │  2  │  -  │  -  │  row 2
├─────┼─────┼─────┼─────┤
│ 16  │  -  │  -  │  -  │  row 3
└─────┴─────┴─────┴─────┘

Score Gained: 4 + 8 + 4 + 16 = 32 points

Key Observations:
- Each row is processed independently
- Tiles are collected from left to right
- Merges happen in order (leftmost pairs first)
- Only ONE merge per tile pair per move
- Empty spaces are automatically created on the right
```

**Implementation:**
```typescript
const moveLeft = (board: Board) => {
  for (let row = 0; row < size; row++) {
    const tiles: Tile[] = [];

    // Collect from left to right
    for (let col = 0; col < size; col++) {
      if (board[row][col]) tiles.push(board[row][col]);
    }

    let col = 0;
    let i = 0;
    while (i < tiles.length) {
      if (i + 1 < tiles.length && tiles[i].value === tiles[i + 1].value) {
        // Merge
        newBoard[row][col] = mergedTile;
        i += 2;
        col++;
      } else {
        // No merge
        newBoard[row][col] = tiles[i];
        i++;
        col++;
      }
    }
  }
}
```

### 4. **Move Right Algorithm**

Slides and merges tiles to the right (towards last column):

```
Algorithm: Move Right with Merge
Purpose: Slide and merge tiles to the right

Key Difference from Move Left:
- Collect tiles from RIGHT to LEFT
- Place tiles starting from rightmost column (size - 1)
- Decrement target column (col--)

Steps:
1. For each row:
   a. Collect all non-empty tiles from RIGHT to LEFT
   b. Initialize target column to (size - 1) (rightmost position)

2. For each collected tile:
   a. Check merge possibility (same logic as left)
   b. Place at target column
   c. Decrement target column (col--)
```

**Detailed Example with Matrix:**

```
Initial State (same as Move Left example):
┌─────┬─────┬─────┬─────┐
│  2  │  -  │  2  │  4  │  row 0
├─────┼─────┼─────┼─────┤
│  -  │  4  │  -  │  4  │  row 1
├─────┼─────┼─────┼─────┤
│  2  │  2  │  2  │  -  │  row 2
├─────┼─────┼─────┼─────┤
│  8  │  -  │  -  │  8  │  row 3
└─────┴─────┴─────┴─────┘
 col0  col1  col2  col3

Processing Row by Row (RIGHT direction):

ROW 0: [2, -, 2, 4]
  Step 1: Collect from RIGHT to LEFT: [4, 2, 2]
  Step 2: Process tiles (starting at col 3, going left):
    - tiles[0]=4 → NO MERGE → place 4 at col 3, col becomes 2
    - tiles[1]=2 and tiles[2]=2 → MERGE → place 4 at col 2, skip both, col becomes 1
  Result: [-, -, 4, 4]

ROW 1: [-, 4, -, 4]
  Step 1: Collect from RIGHT to LEFT: [4, 4]
  Step 2: Process tiles (starting at col 3):
    - tiles[0]=4 and tiles[1]=4 → MERGE → place 8 at col 3, skip both, col becomes 2
  Result: [-, -, -, 8]

ROW 2: [2, 2, 2, -]
  Step 1: Collect from RIGHT to LEFT: [2, 2, 2]
  Step 2: Process tiles (starting at col 3):
    - tiles[0]=2 and tiles[1]=2 → MERGE → place 4 at col 3, skip both, col becomes 2
    - tiles[2]=2 → NO MERGE → place 2 at col 2, col becomes 1
  Result: [-, -, 2, 4]

ROW 3: [8, -, -, 8]
  Step 1: Collect from RIGHT to LEFT: [8, 8]
  Step 2: Process tiles (starting at col 3):
    - tiles[0]=8 and tiles[1]=8 → MERGE → place 16 at col 3, skip both, col becomes 2
  Result: [-, -, -, 16]

Final State After Move Right:
┌─────┬─────┬─────┬─────┐
│  -  │  -  │  4  │  4  │  row 0
├─────┼─────┼─────┼─────┤
│  -  │  -  │  -  │  8  │  row 1
├─────┼─────┼─────┼─────┤
│  -  │  -  │  2  │  4  │  row 2
├─────┼─────┼─────┼─────┤
│  -  │  -  │  -  │ 16  │  row 3
└─────┴─────┴─────┴─────┘

Score Gained: 4 + 8 + 4 + 16 = 32 points (same as left!)

Key Differences:
- Tiles slide to the RIGHT edge (col 3)
- Collection order is reversed (RIGHT to LEFT)
- Target column starts at size-1 and decrements
- Empty spaces created on the LEFT side
```

### 5. **Move Up Algorithm**

Slides and merges tiles upward (towards row 0):

```
Algorithm: Move Up with Merge
Purpose: Slide and merge tiles to the top

Key Difference:
- Process by COLUMN instead of row
- Collect tiles from TOP to BOTTOM
- Place tiles starting from row 0

Steps:
1. For each column (iterate from left to right):
   a. Collect all non-empty tiles from TOP to BOTTOM
   b. Initialize target row to 0 (topmost position)

2. For each collected tile:
   a. Check merge possibility
   b. Place at target row in current column
   c. Increment target row (row++)
```

**Detailed Example with Matrix:**

```
Initial State:
┌─────┬─────┬─────┬─────┐
│  2  │  -  │  4  │  8  │  row 0
├─────┼─────┼─────┼─────┤
│  -  │  4  │  -  │  -  │  row 1
├─────┼─────┼─────┼─────┤
│  2  │  4  │  4  │  8  │  row 2
├─────┼─────┼─────┼─────┤
│  4  │  -  │  2  │  8  │  row 3
└─────┴─────┴─────┴─────┘
 col0  col1  col2  col3

Processing Column by Column (UP direction):

COL 0: [2, -, 2, 4] (reading top to bottom)
  Step 1: Collect from TOP to BOTTOM: [2, 2, 4]
  Step 2: Process tiles (starting at row 0, going down):
    - tiles[0]=2 and tiles[1]=2 → MERGE → place 4 at row 0, skip both, row becomes 1
    - tiles[2]=4 → NO MERGE → place 4 at row 1, row becomes 2
  Result column: [4, 4, -, -]

COL 1: [-, 4, 4, -]
  Step 1: Collect from TOP to BOTTOM: [4, 4]
  Step 2: Process tiles (starting at row 0):
    - tiles[0]=4 and tiles[1]=4 → MERGE → place 8 at row 0, skip both, row becomes 1
  Result column: [8, -, -, -]

COL 2: [4, -, 4, 2]
  Step 1: Collect from TOP to BOTTOM: [4, 4, 2]
  Step 2: Process tiles (starting at row 0):
    - tiles[0]=4 and tiles[1]=4 → MERGE → place 8 at row 0, skip both, row becomes 1
    - tiles[2]=2 → NO MERGE → place 2 at row 1, row becomes 2
  Result column: [8, 2, -, -]

COL 3: [8, -, 8, 8]
  Step 1: Collect from TOP to BOTTOM: [8, 8, 8]
  Step 2: Process tiles (starting at row 0):
    - tiles[0]=8 and tiles[1]=8 → MERGE → place 16 at row 0, skip both, row becomes 1
    - tiles[2]=8 → NO MERGE → place 8 at row 1, row becomes 2
  Result column: [16, 8, -, -]

Final State After Move Up:
┌─────┬─────┬─────┬─────┐
│  4  │  8  │  8  │ 16  │  row 0
├─────┼─────┼─────┼─────┤
│  4  │  -  │  2  │  8  │  row 1
├─────┼─────┼─────┼─────┤
│  -  │  -  │  -  │  -  │  row 2
├─────┼─────┼─────┼─────┤
│  -  │  -  │  -  │  -  │  row 3
└─────┴─────┴─────┴─────┘

Score Gained: 4 + 8 + 8 + 16 = 36 points

Key Observations:
- Each COLUMN is processed independently
- Tiles are collected from TOP to BOTTOM
- Merges happen starting from the top
- Empty spaces created at the BOTTOM
```

### 6. **Move Down Algorithm**

Slides and merges tiles downward (towards last row):

```
Algorithm: Move Down with Merge
Purpose: Slide and merge tiles to the bottom

Key Difference:
- Process by COLUMN instead of row
- Collect tiles from BOTTOM to TOP
- Place tiles starting from row (size - 1)
- Decrement target row (row--)

Steps:
1. For each column:
   a. Collect all non-empty tiles from BOTTOM to TOP
   b. Initialize target row to (size - 1) (bottommost position)

2. For each collected tile:
   a. Check merge possibility
   b. Place at target row in current column
   c. Decrement target row (row--)
```

**Detailed Example with Matrix:**

```
Initial State (same as Move Up example):
┌─────┬─────┬─────┬─────┐
│  2  │  -  │  4  │  8  │  row 0
├─────┼─────┼─────┼─────┤
│  -  │  4  │  -  │  -  │  row 1
├─────┼─────┼─────┼─────┤
│  2  │  4  │  4  │  8  │  row 2
├─────┼─────┼─────┼─────┤
│  4  │  -  │  2  │  8  │  row 3
└─────┴─────┴─────┴─────┘
 col0  col1  col2  col3

Processing Column by Column (DOWN direction):

COL 0: [2, -, 2, 4]
  Step 1: Collect from BOTTOM to TOP: [4, 2, 2]
  Step 2: Process tiles (starting at row 3, going up):
    - tiles[0]=4 → NO MERGE → place 4 at row 3, row becomes 2
    - tiles[1]=2 and tiles[2]=2 → MERGE → place 4 at row 2, skip both, row becomes 1
  Result column: [-, -, 4, 4]

COL 1: [-, 4, 4, -]
  Step 1: Collect from BOTTOM to TOP: [4, 4]
  Step 2: Process tiles (starting at row 3):
    - tiles[0]=4 and tiles[1]=4 → MERGE → place 8 at row 3, skip both, row becomes 2
  Result column: [-, -, -, 8]

COL 2: [4, -, 4, 2]
  Step 1: Collect from BOTTOM to TOP: [2, 4, 4]
  Step 2: Process tiles (starting at row 3):
    - tiles[0]=2 → NO MERGE → place 2 at row 3, row becomes 2
    - tiles[1]=4 and tiles[2]=4 → MERGE → place 8 at row 2, skip both, row becomes 1
  Result column: [-, -, 8, 2]

COL 3: [8, -, 8, 8]
  Step 1: Collect from BOTTOM to TOP: [8, 8, 8]
  Step 2: Process tiles (starting at row 3):
    - tiles[0]=8 and tiles[1]=8 → MERGE → place 16 at row 3, skip both, row becomes 2
    - tiles[2]=8 → NO MERGE → place 8 at row 2, row becomes 1
  Result column: [-, -, 8, 16]

Final State After Move Down:
┌─────┬─────┬─────┬─────┐
│  -  │  -  │  -  │  -  │  row 0
├─────┼─────┼─────┼─────┤
│  -  │  -  │  -  │  -  │  row 1
├─────┼─────┼─────┼─────┤
│  4  │  -  │  8  │  8  │  row 2
├─────┼─────┼─────┼─────┤
│  4  │  8  │  2  │ 16  │  row 3
└─────┴─────┴─────┴─────┘

Score Gained: 4 + 8 + 8 + 16 = 36 points (same as up!)

Key Differences:
- Tiles slide to the BOTTOM edge (row 3)
- Collection order is reversed (BOTTOM to TOP)
- Target row starts at size-1 and decrements
- Empty spaces created at the TOP
```

### Core Principle: Collection Order Matters

The algorithm's correctness depends on collecting tiles in the **direction of movement**:

- **Move Left**: Collect left→right, place at col 0, increment
- **Move Right**: Collect right→left, place at col (size-1), decrement
- **Move Up**: Collect top→bottom, place at row 0, increment
- **Move Down**: Collect bottom→top, place at row (size-1), decrement

This ensures that tiles closer to the target edge are processed first and can merge with tiles behind them.

### 7. **Random Tile Generation**

```
Algorithm: Add Random Tile
Purpose: Add a new tile (2 or 4) at a random empty position

Steps:
1. Scan entire board to find empty positions
2. Store all empty positions in an array
3. If no empty positions, return board unchanged
4. Select random index from empty positions array
5. Generate value: 90% chance of 2, 10% chance of 4
6. Place new tile at selected position with isNew flag

Time Complexity: O(n²) for scanning
Space Complexity: O(n²) worst case for empty positions array
```

### 8. **Game Over Detection**

```
Algorithm: Can Move Check
Purpose: Determine if any valid moves remain

Steps:
1. If any empty positions exist → return true
2. For each position:
   a. Check right neighbor for equal value
   b. Check bottom neighbor for equal value
   c. If any match found → return true
3. No moves available → return false

Time Complexity: O(n²)
Space Complexity: O(1)
```

### 9. **Win Condition Check**

```
Algorithm: Has Won
Purpose: Check if 2048 tile exists

Steps:
1. Scan all board positions
2. If any tile has value 2048 → return true
3. Otherwise → return false

Time Complexity: O(n²)
Space Complexity: O(1)
```

### 10. **Touch Gesture Recognition**

```
Algorithm: Swipe Direction Detection
Purpose: Convert touch gestures to directional moves

Steps:
1. On touch start: Record starting coordinates (x, y)
2. On touch end: Calculate delta
   deltaX = endX - startX
   deltaY = endY - startY

3. If distance < minimum threshold → ignore (prevent accidental swipes)
4. Compare absolute values:
   - If |deltaX| > |deltaY| → horizontal swipe
     • deltaX > 0 → right
     • deltaX < 0 → left
   - If |deltaY| > |deltaX| → vertical swipe
     • deltaY > 0 → down
     • deltaY < 0 → up

Minimum Swipe Distance: 30px
```

---

## Architecture Decisions

### Why Functional Programming?

**1. Immutability**
```typescript
// All operations create new boards, never mutate existing ones
const newBoard = board.map(r => [...r]);
```
- Prevents side effects
- Makes state changes predictable
- Enables easy undo/redo (future feature)
- Simplifies debugging

**2. Pure Functions**
```typescript
// Same input always produces same output
export const move = (board: Board, direction: Direction) => {
  // No external state dependency
  // No side effects
  return { board, score, moved };
}
```
- Testable without mocks
- Composable
- Cacheable results
- Easier to reason about

**3. Separation of Concerns**
- **Game Logic** (`utils/gameLogic.ts`): Pure functions, no UI dependency
- **Components**: Presentation only, receive props
- **Hooks**: Side effects and event handling
- **Types**: Shared contracts

### Why React + TypeScript?

**React:**
- Component-based architecture matches game structure
- Virtual DOM handles efficient re-renders
- Rich ecosystem for animations and state management

**TypeScript:**
- Type safety prevents runtime errors
- Better IDE support with autocomplete
- Self-documenting code with interfaces
- Catches bugs during development

### Why Tailwind CSS?

- **Rapid development**: Utility-first approach
- **Responsive design**: Built-in breakpoints
- **Consistency**: Design system in CSS
- **Small bundle size**: Only used classes included
- **No naming conflicts**: Scoped by design

### State Management Strategy

**Local State with useState:**
- Simple game state doesn't require Redux/Context
- All state changes are synchronous
- Easy to understand and debug

**localStorage for Persistence:**
- Best score persists across sessions
- No backend required for this feature
- Instant access without network calls

### Animation Strategy

**CSS Animations:**
```css
@keyframes scale-in {
  0% { transform: scale(0); }
  100% { transform: scale(1); }
}
```

**Why CSS over JavaScript:**
- Hardware accelerated
- Better performance
- Declarative syntax
- Easier to maintain

**Tile Position with Absolute Positioning:**
- Enables smooth transitions
- Independent tile movement
- Layered rendering for merge animations

### Key Design Patterns

**1. Custom Hook Pattern (useGameControls)**
- Encapsulates input handling logic
- Reusable across components
- Automatic cleanup of event listeners

**2. Controlled Components**
- All state flows down from App component
- Single source of truth
- Predictable data flow

**3. Component Composition**
- Small, focused components
- Easier to test
- Better reusability

**4. Type-First Development**
- Define types before implementation
- Guides development
- Documents data structures

---

## Installation & Usage

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Controls
- **Arrow Keys**: Move tiles up, down, left, right
- **WASD Keys**: Alternative keyboard controls
- **Touch Swipe**: Swipe in any direction on mobile devices
- **New Game Button**: Restart the game
- **Board Size Button**: Change grid size (4x4, 5x5, 6x6)

### Game Rules
1. Use controls to slide all tiles in one direction
2. When two tiles with the same number touch, they merge into one
3. After each move, a new tile (2 or 4) appears
4. Goal: Create a tile with the value 2048
5. Game ends when no more moves are possible

---

## Performance Considerations

### Optimization Techniques

**1. Memoization with useCallback**
```typescript
const handleMove = useCallback((direction: Direction) => {
  // Prevents unnecessary re-renders of child components
}, [gameState]);
```

**2. Efficient Board Representation**
- 2D array for O(1) position access
- Null for empty cells (memory efficient)

**3. Move Validation**
```typescript
if (!result.moved) return; // Don't update state if nothing changed
```
- Prevents unnecessary renders
- Maintains responsive UI

**4. ID Generation for Keys**
```typescript
id: `${Date.now()}-${Math.random()}`
```
- Unique IDs for React reconciliation
- Enables smooth animations

---

## Future Enhancements

1. **Undo/Redo Feature**: Store move history
2. **Leaderboard**: Integration with Supabase database
3. **Multiplayer Mode**: Real-time competition
4. **Custom Themes**: User-selectable color schemes
5. **Sound Effects**: Audio feedback for moves and merges
6. **Accessibility**: Keyboard navigation and screen reader support
7. **AI Solver**: Auto-play mode with strategy visualization

---

## Conclusion

This implementation prioritizes:
- **Clean Code**: Modular, readable, and maintainable
- **Performance**: Efficient algorithms and React optimizations
- **User Experience**: Smooth animations and responsive design
- **Type Safety**: TypeScript for reliability
- **Scalability**: Easy to extend with new features

The functional programming approach with immutable state and pure functions makes the codebase reliable, testable, and easy to reason about.
