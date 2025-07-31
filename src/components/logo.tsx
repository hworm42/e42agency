import * as React from 'react';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
     <img
      src="https://e42art.com/wp-content/uploads/2022/02/e42art-logo.svg"
      alt="Logo"
      className="h-10"
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        target.onerror = null;
        target.src = "https://placehold.co/150x50/e50023/white?text=Logo";
      }}
    />
  );
}
