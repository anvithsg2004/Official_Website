import React, { useEffect, useState } from 'react';
import './StatsCounter.css';

const statsData = [
  { label: 'Years of Industry Experience', target: 1 },
  { label: 'Successful Projects Delivered', target: 40 },
  { label: 'Software Development Experts', target: 150 },
  { label: 'Industries Served', target: 35 },
];

const StatsCounter = () => {
  const [counts, setCounts] = useState(statsData.map(() => 0));

  useEffect(() => {
    const intervals = statsData.map((stat, i) => {
      return setInterval(() => {
        setCounts(prev => {
          const updated = [...prev];
          if (updated[i] < stat.target) {
            updated[i]++;
          }
          return updated;
        });
      }, 30); // speed of count up
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <div className="stats-section">
      <div className="stats-wrapper">
        {statsData.map((stat, i) => (
          <div className="stat-card" key={i}>
            <h1>{counts[i]}<span>+</span></h1>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCounter;
