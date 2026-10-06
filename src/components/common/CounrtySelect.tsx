import countryList from "react-select-country-list";

interface CountrySelectProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export default function CountrySelect({
  value,
  onChange,
  error,
}: CountrySelectProps) {
  const countries = countryList().getData();

  return (
    <div>
      <label
        htmlFor="country"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        Country
      </label>

      <select
        id="country"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-amber-600"
      >
        <option value="">Select country</option>

        {countries.map((country: any) => (
          <option key={country.value} value={country.label}>
            {country.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}