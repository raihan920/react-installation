import React from 'react';
function BioData(props) {
    return (
        <div className="bio-data-card">
            <div className="header">
                <img src={props.imageUrl} alt="Profile Picture" className="profile-pic" />
                <h1>{props.name}</h1>
                <p className="title">{props.title}</p>
            </div>

            <div className="content">
                <h2>Personal Information</h2>
                <ul>
                    <li><strong>Date of Birth:</strong> {props.dob}</li>
                    <li><strong>Gender:</strong> {props.gender}</li>
                    <li><strong>Nationality:</strong> {props.nationality}</li>
                    <li><strong>Address:</strong> {props.address}</li>
                    <li><strong>Email:</strong> {props.email}</li>
                    <li><strong>Phone:</strong> {props.phone}</li>
                </ul>
                
                <h2>Education</h2>
                <ul>
                    {props?.education?.map((edu, index) => (
                        <li key={index}>
                            <strong>{edu.degree}</strong>, {edu.institution} ({edu.year})
                        </li>
                    ))}
                </ul>
                

                <h2>Skills</h2>
                <ul className="skills">
                    {props?.skills?.map((skill, index) => (
                        <li key={index}>{skill}</li>
                    ))}                    
                </ul>
            </div>
        </div>

    );
}
export default BioData;