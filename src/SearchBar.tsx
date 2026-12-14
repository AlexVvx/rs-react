import { useState } from 'react';

type SearchBarProps = {
  onSubmit: (city: string) => void;
};

export function SearchBar({ onSubmit }: SearchBarProps) {
  const [city, setCity] = useState('');
  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(city);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={city} onChange={(event) => setCity(event.target.value)} type="text" id="search-bar" placeholder="Enter location here"></input>
      <label htmlFor="search-bar">Location</label>
      <ul className="units-selector">
        <li value="metric">Metric</li>
        <li value="imperial">Imperial</li>
      </ul>
    </form>
  );
}
