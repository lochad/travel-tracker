import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import "leaflet/dist/leaflet.css"
// import geoData from '/Users/londonwalker/Documents/states-map/public/ranking.json'; 
import { useRef, useState, useContext, useEffect } from 'react'
import 'leaflet/dist/leaflet.css';

export default function MapComponent() {
  // setting up states and ref
  const [geoData, setGeoData] = useState(null);
  const [popup, setPoup] = useState('no item selected');
  const [selected, setSelected] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false); 
  const sidebarRef = useRef(null);
  const geoJsonRef = useRef();

  useEffect(() => {
    fetch('/ranking.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((data) => setGeoData(data))
      .catch((err) => console.error('Failed to load ranking data:', err));
  }, []);

  // default positioning
  const position = [37.8283, -98.5795];

  // styling for states visited and selected
  const stateStyle = (feature) => {
        const visited = feature.properties.Visited === 'Y';
        let fillColors = '';
        if (selected === feature.properties.STATE_NAME){fillColors= '#28190E'}
        else {fillColors= visited ? '#809848' : '#CCCCCC'};
        return {
          fillColor: fillColors,
          fillOpacity: 0.7,
          color: 'black',
          weight: 1.5,
          dashArray: '3',
        };
      };

const onEachClick = (feature, layer) => {
    layer.on({ click: handleFeatureClick,
      // setting hover color
      mouseover: (e) => {
        e.target.setStyle({
          weight: 3,
          color: '#06402B',
          fillOpacity: .9
        });
        e.target.bringToFront();
      },
      mouseout: (e) => {
        // reset to original color after moving off
        if (e.target.options.fillColor != '#28190E'){
          e.target.setStyle(stateStyle(feature))
        } else{
          e.target.setStyle({fillOpacity: 0.7,color: '#28190E',weight: 1.5})
        }
      },
     });
  };
  // set clicked style and popup and open sidebar
  const handleFeatureClick = (e) => {
    if (!geoJsonRef.current) return;
    geoJsonRef.current.resetStyle();
    const layer = e.target;
    setPoup(layer.feature.properties);
    setSelected(layer.feature.properties.STATE_NAME);
    setSidebarOpen(true); 
  };

  return (
    <div className='html-div'>
      <div className='sidebar-div' style={{width: sidebarOpen ? '25%' : '0%', padding: sidebarOpen ? '16px' : '0px'}}>
        <button onClick={() => setSidebarOpen(false)} className='close-button'>x</button>
        <h2 className='popup-header-font'>{popup.STATE_NAME || 'Select a State'}</h2>
        {popup.STATE_NAME ? (
          <div>
            <p><strong>Visited:</strong> {popup.Visited === 'Y' ? 'Yes' : 'No'}</p>
            <p><strong>Ranking:</strong> {popup.Ranking || 'N/A'}</p>
            <p><strong>Memory:</strong> {popup.Memory || 'None recorded'}</p>
            {popup.Picture && (<img src={`/state_imgs/${popup.Picture}`} alt={popup.Alt_Text || 'State image'} className='popup-image'/>)}
            {popup.Caption && (<p className='popup-caption'> {popup.Caption}</p>)}
          </div>
        ) : (<p>Click on a state on the map to see details.</p>
        )}
      </div>

      <div className='map-container'>
        <MapContainer 
          center={position} zoom={4} className='map' scrollWheelZoom={true}>
          <TileLayer attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {geoData && (<GeoJSON data={geoData.features || geoData} style={stateStyle} onEachFeature={onEachClick} ref={geoJsonRef} />)}
        </MapContainer>
      </div>
    </div>
  );
}