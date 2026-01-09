'use client';

import { Cat } from '@/types/cat';

interface CatListProps {
  cats: Cat[];
  onEdit: (cat: Cat) => void;
  onDelete: (id: number) => void;
}

export default function CatList({ cats, onEdit, onDelete }: CatListProps) {
  if (cats.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p className="text-lg">No spy cats yet.</p>
        <p className="text-sm mt-2">Add your first spy cat using the form on the left.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-[600px] overflow-y-auto">
      {cats.map((cat) => (
        <div
          key={cat.id}
          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {cat.name}
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                <div>
                  <span className="font-medium">Breed:</span> {cat.breed}
                </div>
                <div>
                  <span className="font-medium">Experience:</span> {cat.years_of_experience} years
                </div>
                <div className="col-span-2">
                  <span className="font-medium">Salary:</span> ${cat.salary.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  })}
                </div>
              </div>
            </div>
            <div className="flex gap-2 ml-4">
              <button
                onClick={() => onEdit(cat)}
                className="px-3 py-1.5 text-sm bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-colors"
                title="Edit salary"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(cat.id)}
                className="px-3 py-1.5 text-sm bg-red-100 text-red-700 rounded-md hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 transition-colors"
                title="Delete cat"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
