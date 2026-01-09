'use client';

import { useState, useEffect } from 'react';
import { Cat, CatCreate } from '@/types/cat';
import { apiClient } from '@/lib/api';
import CatList from '@/components/CatList';
import CatForm from '@/components/CatForm';
import ErrorMessage from '@/components/ErrorMessage';

export default function Home() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingCat, setEditingCat] = useState<Cat | null>(null);

  useEffect(() => {
    loadCats();
  }, []);

  const loadCats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiClient.getCats();
      setCats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load cats');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCat = async (data: CatCreate | { salary: number }) => {
    try {
      setError(null);
      if (!('name' in data) || !('breed' in data) || !('years_of_experience' in data)) {
        throw new Error('Invalid data for creating a cat');
      }
      const catData = data as CatCreate;
      const newCat = await apiClient.createCat(catData);
      setCats([...cats, newCat]);
    } catch (err) {
      throw err; 
    }
  };

  const handleUpdateCat = async (data: CatCreate | { salary: number }) => {
    if (!editingCat) return;
    try {
      setError(null);
      const salary = 'salary' in data ? data.salary : (data as CatCreate).salary;
      const updatedCat = await apiClient.updateCat(editingCat.id, { salary });
      setCats(cats.map((cat: Cat) => cat.id === editingCat.id ? updatedCat : cat));
      setEditingCat(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update cat');
    }
  };

  const handleDeleteCat = async (id: number) => {
    if (!confirm('Are you sure you want to delete this spy cat?')) {
      return;
    }

    try {
      setError(null);
      await apiClient.deleteCat(id);
      setCats(cats.filter((cat: Cat) => cat.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete cat');
    }
  };

  const handleEditClick = (cat: Cat) => {
    setEditingCat(cat);
  };

  const handleCancelEdit = () => {
    setEditingCat(null);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🐱 Spy Cat Agency
          </h1>
          <p className="text-gray-600">
            Manage your elite spy cats and their missions
          </p>
        </div>

        {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              {editingCat ? 'Edit Cat Salary' : 'Add New Spy Cat'}
            </h2>
            <CatForm
              onSubmit={editingCat ? handleUpdateCat : handleCreateCat}
              editingCat={editingCat}
              onCancel={editingCat ? handleCancelEdit : undefined}
            />
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Spy Cats ({cats.length})
            </h2>
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                <p className="mt-2 text-gray-600">Loading cats...</p>
              </div>
            ) : (
              <CatList
                cats={cats}
                onEdit={handleEditClick}
                onDelete={handleDeleteCat}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
