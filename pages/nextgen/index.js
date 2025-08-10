/*
Minimum next js code to set a version cookie and redirect to the home page
*/

import React from 'react';
import Router from 'next/router';

const Index = () => {
    React.useEffect(() => {
        document.cookie = `_v=version-2;max-age=2592000;path=/`;
        setTimeout(() => {
            window.location.replace("/");
        }, 500);
    }, []);
    
    return <p>Redirecting...</p>;
    }

export default Index;