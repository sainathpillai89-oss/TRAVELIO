
import React from 'react';
import { travelData } from './travelData'; 
import './App.css';

function App() {
  return (
    <div className="container">
      <h1 className="title">India Travel Guide</h1>
      
      <div className="card-grid">
        {/* Check if travelData exists and has items */}
        {travelData && travelData.length > 0 ? (
          travelData.map((item, index) => (
            <div className="card" key={index}>
              {/* Fallback image if you don't have links yet */}
              <img 
                src={`https://picsum.photos/seed/${index}/300/200`} 
                className="card-img" 
                alt={item["Destination Name"]} 
              />
              <div className="card-body">
                {/* Note the ["Brackets"] for names with spaces */}
                <h2 className="card-title">{item["Destination Name"]}</h2>
                <p className="state"><strong>State:</strong> {item["State"]}</p>
                <p className="info"><strong>Attraction:</strong> {item["Popular Attraction"]}</p>
                <p className="Accessibility"><strong>Accessibility</strong>{item["Accessibility"]}</p>
                <p className="Nearest Airport" ><strong>Nearest Airport :- </strong>{item["Nearest Airport"]}</p>
                <p className="Nearest Railway Station" ><strong>Nearest Railway Station :- </strong>{item["Nearest Railway Station"]}</p>
                
              </div>
            </div>
          ))
        ) : (
          <p>No data found. Check your travelData.js file.</p>
        )}
      </div>
    </div>
  );
}

export default App;