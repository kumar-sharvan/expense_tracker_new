import React from 'react';

const Loader = ({ message = 'Loading...' }) => {
    return (
        <div className="loader-overlay">
            <div className="text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">{message}</p>
            </div>
        </div>
    );
};

export default Loader;