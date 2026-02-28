import React, { useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';

// Xarita o'lchami
const containerStyle = {
    width: '100%',
    height: '500px',
    borderRadius: '20px'
};

// Markaz (Toshkent koordinatalari)
const center = {
    lat: 41.3111,
    lng: 69.2797
};

// Shifoxonalar ma'lumotlari
const clinics = [
    {
        id: 1,
        name: "Respublika Shoshilinch Tibbiy Yordam Ilmiy Markazi (16-shifoxona)",
        pos: { lat: 41.2827, lng: 69.2131 },
        address: "Toshkent sh., Kichik halqa yo'li, 2",
        type: "Davlat"
    },
    {
        id: 2,
        name: "Akademik V.Vohidov nomidagi Respublika Ixtisoslashtirilgan Xirurgiya Markazi",
        pos: { lat: 41.2785, lng: 69.2105 },
        address: "Toshkent sh., Kichik halqa yo'li, 10",
        type: "Davlat"
    },
    {
        id: 3,
        name: "Respublika Ixtisoslashtirilgan Kardiologiya Ilmiy-Amaliy Tibbiyot Markazi",
        pos: { lat: 41.3194, lng: 69.2618 },
        address: "Toshkent sh., Mirzo Ulug'bek tumani, Osiyo ko'chasi",
        type: "Davlat"
    },
    {
        id: 4,
        name: "Toshkent Tibbiyot Akademiyasi Ko'p Tarmoqli Klinikasi (TTA)",
        pos: { lat: 41.3484, lng: 69.2848 },
        address: "Toshkent sh., Olmazor tumani, Farobiy ko'chasi, 2",
        type: "Davlat"
    },
    {
        id: 5,
        name: "Respublika Ixtisoslashtirilgan Onkologiya va Radiologiya Markazi",
        pos: { lat: 41.3533, lng: 69.2155 },
        address: "Toshkent sh., Olmazor tumani, Farobiy ko'chasi, 383",
        type: "Davlat"
    },
    {
        id: 6,
        name: "Respublika Ixtisoslashtirilgan Gematologiya va Qon Quyish Ilmiy-Amaliy Markazi",
        pos: { lat: 41.3323, lng: 69.2905 },
        address: "Toshkent sh., Chilonzor tumani, Qatortol ko'chasi",
        type: "Davlat"
    },
    {
        id: 7,
        name: "Respublika Ixtisoslashtirilgan Pediatriya Ilmiy-Amaliy Tibbiyot Markazi",
        pos: { lat: 41.3654, lng: 69.2895 },
        address: "Toshkent sh., Olmazor tumani, Chimboy ko'chasi",
        type: "Davlat"
    },
    {
        id: 8,
        name: "Respublika Ixtisoslashtirilgan Endokrinologiya Ilmiy-Amaliy Tibbiyot Markazi",
        pos: { lat: 41.3255, lng: 69.2855 },
        address: "Toshkent sh., Mirzo Ulug'bek tumani, Mirzo Ulug'bek ko'chasi",
        type: "Davlat"
    }
];

const mapOptions = {
    disableDefaultUI: false, // Xarita boshqaruv tugmalarini qoldirish
    styles: [
        {
            featureType: "poi.business",
            stylers: [{ visibility: "off" }] // Biznes joylarni yashirish
        },
        {
            featureType: "poi.medical",
            stylers: [{ color: "#ff0000" }] // Tibbiy joylarni ajratib ko'rsatish
        }
    ]
};

// <GoogleMap options={mapOptions} ... /> qilib ishlatsang bo'ladi.



const MapComponent = () => {
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: "AIzaSyBrzTVj6V3w6PVIYEB8DDueGe1f9abOZ3c" // Bu yerga kalit qo'yiladi
    });

    const [selectedClinic, setSelectedClinic] = useState(null);

    return isLoaded ? (
        <div className="module-container">
            <div className="module-header">
                <h2>📍 Tibbiy Muassasalar Xaritasi</h2>
                <p>Sizga yaqin klinika va shifoxonalarni toping</p>
            </div>

            <GoogleMap
                mapContainerStyle={containerStyle}
                center={center}
                zoom={12}
            >
                {clinics.map(clinic => (
                    <Marker
                        key={clinic.id}
                        position={clinic.pos}
                        onClick={() => setSelectedClinic(clinic)}
                        icon={{
                            url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png", // Ko'k rangli marker
                            scaledSize: new window.google.maps.Size(40, 40)
                        }}
                    />
                ))}

                {selectedClinic && (
                    <InfoWindow
                        position={selectedClinic.pos}
                        onCloseClick={() => setSelectedClinic(null)}
                    >
                        <div style={{ padding: '10px', maxWidth: '200px' }}>
                            <h4 style={{ margin: '0 0 5px 0' }}>{selectedClinic.name}</h4>
                            <p style={{ fontSize: '12px', color: '#666' }}>📍 {selectedClinic.address}</p>
                            <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${selectedClinic.pos.lat},${selectedClinic.pos.lng}`}
                                target="_blank"
                                rel="noreferrer"
                                style={{ color: '#3498db', fontWeight: 'bold', textDecoration: 'none' }}
                            >
                                🚗 Yo'nalish olish
                            </a>
                        </div>
                    </InfoWindow>
                )}
            </GoogleMap>
        </div>
    ) : <p>Xarita yuklanmoqda...</p>;
};

export default MapComponent;