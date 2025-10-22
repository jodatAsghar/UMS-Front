import React, { CSSProperties, useState, useEffect } from 'react';
import '../../styles/_gridlayout.scss';

interface GridItem {
  id: string;
  content: React.ReactNode;
  matrix: number[][];
  position?: { row: number; col: number };
  mobileOrder?: number;
}

interface GridLayoutResponsiveProps {
  items: GridItem[];
  columns?: number;
  gap?: string;
}

const GridLayoutResponsive: React.FC<GridLayoutResponsiveProps> = ({ 
  items, 
  columns = 6, 
  gap = '8px' 
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [gridAreas, setGridAreas] = useState<string[][]>([]);
  const [gridItems, setGridItems] = useState<GridItem[]>([]);

  // Initialize grid and handle responsiveness
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Initialize grid areas
    const initialGridAreas = Array(columns).fill(null).map(() => Array(columns).fill(''));
    setGridAreas(initialGridAreas);
    setGridItems(items);
    
    return () => window.removeEventListener('resize', handleResize);
  }, [items, columns]);


  useEffect(() => {
  setGridItems(items);  // Update local state when props change

  console.log("Received items:", items); 
}, [items]);

  // Generate CSS grid template
  const getGridTemplate = () => {
    if (isMobile) {
      return {
        display: 'flex',
        flexDirection: 'column' as const,
        gap
      };
    }

    return {
      display: 'grid',
      gridTemplateColumns: `repeat(${columns}, 1fr)`,
      gridTemplateRows: `repeat(${columns}, 1fr)`,
      gap
    };
  };

  // Calculate grid area for an item
   const getItemArea = (item: GridItem) => {
    if (isMobile) return {};

    const startRow = item.position?.row || 0;
    const startCol = item.position?.col || 0;
    
    // Find the actual occupied area in the matrix
    let rowSpan = 0;
    let colSpan = 0;
    
    // Calculate row span (how many consecutive rows have at least one '1')
    for (let r = 0; r < item.matrix.length; r++) {
      if (item.matrix[r].includes(1)) {
        rowSpan++;
      } else if (rowSpan > 0) {
        break; // Stop if we've found rows but encounter an empty one
      }
    }
    
    // Calculate column span (max width across all rows)
    for (let r = 0; r < rowSpan; r++) {
      let currentColSpan = 0;
      for (let c = 0; c < item.matrix[r].length; c++) {
        if (item.matrix[r][c] === 1) {
          currentColSpan = c + 1; // +1 because we want the span count
        }
      }
      colSpan = Math.max(colSpan, currentColSpan);
    }
    
    return {
      gridArea: `${startRow + 1} / ${startCol + 1} / span ${rowSpan} / span ${colSpan}`
    };
  };

  // Get item order for mobile view
  const getItemOrder = (item: GridItem) => {
    if (!isMobile) return {};
    return {
      order: item.mobileOrder || 0
    };
  };

  return (
    <div className={`metro-dashboard ${isMobile ? 'mobile' : 'desktop'}`} style={getGridTemplate()}>
      {gridItems.map((item) => (
        <div 
          key={item.id}
          className={`metro-tile ${isMobile ? 'mobile' : 'desktop'}`}
          style={{
            ...getItemArea(item),
            ...getItemOrder(item)
          }}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
};

export default GridLayoutResponsive;