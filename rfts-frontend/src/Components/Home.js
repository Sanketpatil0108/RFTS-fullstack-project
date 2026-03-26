import React from 'react';
import { Table, TableHead, TableRow, TableCell } from '@mui/material';

function Home() {
    const role = sessionStorage.getItem("userRole");
    return (
        <>
        <div style={{ textAlign: 'left' , backgroundColor: '#051e44', width: '100%', }}>
            <h2 style={{ textAlign: 'left' , paddingLeft: '20px' , margin: '10px 0 10px 0' }}>Incident Summary</h2>
            <Table style={{ width: '80%',backgroundColor: '#59a1e4', margin: '20px auto', borderCollapse: 'collapse' }}>
                <TableHead>
                    <TableRow>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Open Incidents</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Pending Internal Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Pending BSA Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Returned by Internal Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Returned by BSA Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Closed Incidents</TableCell>    
                    </TableRow>
                </TableHead>
                <TableRow>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                </TableRow>
            </Table>
        </div>
        <div>{role}</div>
        <div style={{ textAlign: 'left' , backgroundColor: '#0a4424', width: '100%' }}>
            <h2 style={{ textAlign: 'left' , paddingLeft: '30px' }}>Incident Detail Table</h2>
                <Table style={{ width: '80%',backgroundColor: '#59a1e4', margin: '20px auto', borderCollapse: 'collapse' }}>
                <TableHead>
                    <TableRow>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Open Incidents</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Pending Internal Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Pending BSA Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Returned by Internal Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Returned by BSA Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Closed Incidents</TableCell>    
                    </TableRow>
                </TableHead>
                <TableRow>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                </TableRow>
            </Table>
        </div>
        </>
    );
}

export default Home;