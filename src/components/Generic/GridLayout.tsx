import React, { CSSProperties, useState, useEffect } from 'react';
import '../../styles/_gridlayout.scss';

interface GridItem {
  content: React.ReactNode;
  matrix: number[][];
  position?: { row: number; col: number };
  
}

interface GridLayoutProps {
  items: GridItem[];
}

const GridLayout: React.FC<GridLayoutProps> = ({ items }) => {
  const [isMobile, setIsMobile] = useState(true);
  const [grid, setGrid] = useState<(React.ReactNode | null)[][]>([]);
  const [mergeMap, setMergeMap] = useState<number[][]>([]);
  const [isReady, setIsReady] = useState(false);

  // Initialize grid and merge map
  useEffect(() => {

    if (items ==  undefined)  return;
    // Create empty 6x6 grid
    const initialGrid = Array(6).fill(null).map(() => Array(6).fill(null));
    const initialMergeMap = Array(6).fill(null).map(() => Array(6).fill(0));

    items.forEach(item => {
      const startRow = item.position?.row || 0;
      const startCol = item.position?.col || 0;

      // Validate position and matrix size
      if (startRow >= 6 || startCol >= 6) {
        console.warn(`Invalid position (row: ${startRow}, col: ${startCol}). Must be within 0-5.`);
        return;
      }

      // Calculate how much of the matrix we can fit
      const maxRows = 6;
      const maxCols = 6;

      // Place the content according to the matrix pattern
      for (let row = 0; row < maxRows; row++) {
        for (let col = startCol; col < maxCols; col++) {
          const targetRow = startRow + row;
          const targetCol = startCol + col;
          
          if (item.matrix[row][col] === 1) {
            initialGrid[row][col] = item.content;
            initialMergeMap[row][col] = 1;
          }
        }
      }
    });

    setGrid(initialGrid);
    setMergeMap(initialMergeMap);
    setIsReady(true);
  }, [items]);

  // Check for mobile view
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate merged areas
  const getMergedArea = (row: number, col: number) => {
    if (!isReady || isMobile || mergeMap[row]?.[col] !== 1) return { rowSpan: 1, colSpan: 1 };
    
    // Find which item this cell belongs to
    const content = grid[row][col];
    if (!content) return { rowSpan: 1, colSpan: 1 };

    let rowSpan = 1;
    let colSpan = 1;
    
    // Calculate vertical merge
    for (let r = row + 1; r < 6; r++) {
      if (grid[r]?.[col] === content && mergeMap[r]?.[col] === 1) {
        rowSpan++;
      } else {
        break;
      }
    }
    
    // Calculate horizontal merge
    for (let c = col + 1; c < 6; c++) {
      if (grid[row]?.[c] === content && mergeMap[row]?.[c] === 1) {
        colSpan++;
      } else {
        break;
      }
    }
    
    return { rowSpan, colSpan };
  };

  // Render grid cells
  const renderCells = () => {
    if (!isReady) return null;

    const renderedCells = new Set<string>();
    const cells = [];
    
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 6; col++) {
        const cellKey = `${row}-${col}`;
        
        // Skip if this cell is part of a merged area we've already rendered
        if (renderedCells.has(cellKey)) continue;
        
        const content = grid[row]?.[col];
        const { rowSpan, colSpan } = getMergedArea(row, col);
        
        // Mark merged cells as rendered
        for (let r = row; r < row + rowSpan && r < 6; r++) {
          for (let c = col; c < col + colSpan && c < 6; c++) {
            renderedCells.add(`${r}-${c}`);
          }
        }
        
        // Don't render empty cells
        if (!content && rowSpan === 1 && colSpan === 1) continue;
        
        cells.push(
          <div
            key={cellKey}
            className={`grid-cell ${
              mergeMap[row]?.[col] === 1 ? 'merged' : ''
            } ${isMobile ? 'mobile' : ''}`}
            style={getCellStyle(row, col, rowSpan, colSpan)}
          >
            {content}
          </div>
        );
      }
    }
    
    return cells;
  };

  // Get cell styling
  const getCellStyle = (
    row: number,
    col: number,
    rowSpan: number,
    colSpan: number
  ): CSSProperties => {
    if (isMobile) {
      return {
        order: row * 6 + col // Maintain logical ordering
      };
    }
    
    return {
      gridRow: `${row + 1} / span ${rowSpan}`,
      gridColumn: `${col + 1} / span ${colSpan}`,
      zIndex: mergeMap[row]?.[col] === 1 ? 1 : 0
    };
  };

  // Container style
  const containerStyle: CSSProperties = {
    width: '100%',
    height: '100%',
    overflow: isMobile ? 'auto' : 'hidden'
  };

  return (
    <div 
      className={`grid-container ${isMobile ? 'mobile' : 'desktop'}`}
      style={containerStyle}
    >
      {isReady ? renderCells() : <div className="loading">Loading grid...</div>}
    </div>
  );
};

export default GridLayout;