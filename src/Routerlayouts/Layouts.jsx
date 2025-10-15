import React from 'react';
import { Outlet } from 'react-router';

const Layouts = () => {
    return (
        <div>
            <Outlet></Outlet>
        </div>
    );
};

export default Layouts;