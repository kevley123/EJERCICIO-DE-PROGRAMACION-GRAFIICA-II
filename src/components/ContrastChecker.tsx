import React, { useState } from 'react';
import '../styles/ContrastChecker.scss';

const ContrastChecker: React.FC = () => {
    const [color, setColor] = useState('#2563eb'); // Default blue like in photo

    return (
        <div className="contrast-checker-photo">
            <h2>Prueba de Contraste</h2>

            <div className="color-input-section">
                <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="color-circle-input"
                />
                <div className="preview-circle" style={{ backgroundColor: color }}></div>
            </div>

            <div className="legibility-banner" style={{ backgroundColor: color }}>
                <p className="text-white">TEXTO BLANCO: ¿ES LEGIBLE?</p>
                <p className="text-black">TEXTO NEGRO: ¿ES LEGIBLE?</p>
            </div>
        </div>
    );
};

export default ContrastChecker;