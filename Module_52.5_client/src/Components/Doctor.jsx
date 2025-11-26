import React from 'react';
import { useLoaderData } from 'react-router';

const Doctor = () => {

    const doctor = useLoaderData();

    return (
        <div>
            <h2>{doctor.name}</h2>
            <img src={doctor.profileImage} alt="" />
        </div>
    );
};

export default Doctor;