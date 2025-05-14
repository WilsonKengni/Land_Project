import React, { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ContactList = () => {
    const contacts = [{id : "1", name : "koktos", email : "koktos@gmail.com", phone : "6 57 54 67 53"},
        {id : "2", name : "koktosLITOS", email : "koktoslitos@gmail.com", phone : "6 57 56 77 53"}, 
        {id : "3", name : "koktoscikok", email : "koktoscikos@gmail.com", phone : "6 57 34 23 53"},
    ];

    return (
        <>
            <div className="container mt-4">
                <h3 className="text-primary">Liste des contacts</h3>
                <ul className="list-group shadow">
                    {contacts.map(contact => (
                        <li key={contact.id} className="list-group-item"> {contact.name} - {contact.email} - {contact.phone} </li>
                    ))}
                </ul>
            </div>
        </>
    );

};

export default ContactList;