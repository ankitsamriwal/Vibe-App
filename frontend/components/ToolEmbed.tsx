'use client';

import { useState } from 'react';

interface ToolEmbedProps {
  type: 'gratuity_calculator' | 'wps_checker' | 'leave_calculator';
}

export function ToolEmbed({ type }: ToolEmbedProps) {
  const [salary, setSalary] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculateGratuity = () => {
    const monthlySalary = parseFloat(salary);
    const yearsWorked = parseFloat(years);

    if (isNaN(monthlySalary) || isNaN(yearsWorked)) {
      return;
    }

    let gratuity = 0;

    if (yearsWorked <= 5) {
      // First 5 years: 21 days per year
      gratuity = (monthlySalary / 30) * 21 * yearsWorked;
    } else {
      // First 5 years: 21 days per year
      const first5Years = (monthlySalary / 30) * 21 * 5;
      // Remaining years: 30 days per year
      const remainingYears = (monthlySalary / 30) * 30 * (yearsWorked - 5);
      gratuity = first5Years + remainingYears;
    }

    setResult(Math.round(gratuity));
  };

  if (type === 'gratuity_calculator') {
    return (
      <div className="mt-4 p-4 bg-white border rounded-lg shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-3">📊 Gratuity Calculator</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Basic Salary (AED)</label>
            <input
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              placeholder="e.g., 10000"
              className="w-full p-2 border rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Years of Service</label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="e.g., 5"
              className="w-full p-2 border rounded-md"
            />
          </div>
          <button
            onClick={calculateGratuity}
            className="w-full py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700"
          >
            Calculate
          </button>
          {result !== null && (
            <div className="p-3 bg-teal-50 rounded-md">
              <p className="text-sm text-gray-600">Estimated Gratuity:</p>
              <p className="text-xl font-bold text-teal-700">AED {result.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">
                *Based on UAE Labor Law. Actual amount may vary.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
