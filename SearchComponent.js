import React, { useState, useEffect } from 'react';

// --- Mock Data and API ---
const FRUITS = [
  'Apple', 'Banana', 'Orange', 'Pineapple', 'Strawberry', 'Blueberry',
  'Raspberry', 'Grape', 'Watermelon', 'Mango', 'Peach', 'Cherry',
  'Plum', 'Pear', 'Kiwi', 'Avocado', 'Pomegranate'
];

/**
 * Mocks a network request to fetch search results.
 * @param {string} query The search query.
 * @returns {Promise<string[]>} A promise that resolves with filtered results.
 */
const mockApiFetch = async (query) => {
  console.log(`Searching for: ${query}`);
  
  // Simulate network latency.
  await new Promise(resolve => setTimeout(resolve, 500));

  // Simulate a potential API error.
  if (query.toLowerCase() === 'error') {
    throw new Error('API Error: Failed to fetch results.');
  }

  if (!query) {
    return [];
  }

  const lowerCaseQuery = query.toLowerCase();
  return FRUITS.filter(fruit => fruit.toLowerCase().includes(lowerCaseQuery));
};


// --- The Main App Component ---

export default function App() {
  // State for the input value.
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for the search results.
  const [results, setResults] = useState([]);
  
  // State to manage loading status.
  const [isLoading, setIsLoading] = useState(false);
  
  // State to handle errors.
  const [error, setError] = useState(null);

  // Effect for Fetching Data:
  // This effect runs whenever the `searchTerm` changes.
  useEffect(() => {
    // If the search term is empty, clear results and don't call the API.
    if (searchTerm === '') {
      setResults([]);
      return;
    }

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const apiResults = await mockApiFetch(searchTerm);
        setResults(apiResults);
      } catch (err) {
        setError(err.message);
        setResults([]); // Clear results on error.
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [searchTerm]); // Dependency array: runs only when `searchTerm` changes.

  return (
    <div className="bg-gray-900 min-h-screen text-white font-sans p-4 sm:p-8 flex items-start justify-center">
      <div className="max-w-xl w-full">
        <h1 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-6 text-center">Fruit Search</h1>
        
        <div className="relative">
          <input
            type="text"
            placeholder="Search for a fruit (or type 'error')..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
          />
          <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="mt-6 min-h-[200px] p-1">
          {isLoading && (
            <div className="text-center text-gray-400">Loading...</div>
          )}

          {error && (
            <div className="text-center text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</div>
          )}

          {!isLoading && !error && (
            <ul>
              {results.length > 0 ? (
                results.map((fruit) => (
                  <li key={fruit} className="bg-gray-800 p-3 mb-2 rounded-md border border-gray-700 hover:bg-gray-700 transition-colors">
                    {fruit}
                  </li>
                ))
              ) : (
                // Show message if user has typed something but no results are found.
                searchTerm && <div className="text-center text-gray-500">No fruits found.</div>
              )}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

