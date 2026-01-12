import React from 'react'

export function CategorySkeleton() {
  return (
    <div className="animate-pulse flex gap-2 overflow-x-auto pb-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex-shrink-0 w-24 h-10 bg-gray-200 rounded-full" />
      ))}
    </div>
  )
}

export function MenuItemCardSkeleton() {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100 animate-pulse">
      <div className="aspect-video w-full bg-gray-200" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-2/3" />
        <div className="h-6 bg-gray-200 rounded w-1/4" />
      </div>
    </div>
  )
}

export function MenuItemsSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <MenuItemCardSkeleton key={i} />
      ))}
    </div>
  )
}
