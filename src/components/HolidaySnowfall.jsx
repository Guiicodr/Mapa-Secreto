import React from 'react';

export default function HolidaySnowfall({ className = '' }) {
    return (
        <div className={`holiday-snowfall ${className}`} aria-hidden="true">
            <span>❄</span><span>❄</span><span>❄</span><span>❄</span><span>❄</span>
            <span>❄</span><span>❄</span><span>❄</span><span>❄</span><span>❄</span>
            <span>❄</span><span>❄</span><span>❄</span><span>❄</span><span>❄</span>
            <span>❄</span><span>❄</span><span>❄</span><span>❄</span><span>❄</span>
        </div>
    );
}
