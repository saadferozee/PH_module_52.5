import React from 'react';
import { Link, useLoaderData } from 'react-router';

const Doctors = () => {

    const doctors = useLoaderData();

    return (
        <div>
            <h3>This is all doctors {doctors.length}</h3>
            {
                doctors.map(doctor => <li><Link to={`/doctors/${doctor.doctorId}`}>{doctor.name}</Link></li>)
            }
        </div>
    );
};

export default Doctors;