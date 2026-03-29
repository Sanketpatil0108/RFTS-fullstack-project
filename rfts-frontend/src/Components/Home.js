import React from 'react';
import { Table, TableHead, TableRow, TableCell, TextField, Button } from '@mui/material';
import { useContext } from 'react';
import GlobalContext from './GlobalContext';

function Home() {
    const {role} = useContext(GlobalContext);
    const [searchText, setSearchText] = React.useState("");
    //const role = sessionStorage.getItem("userRole");
    return (
        <>
        <div style={{ textAlign: 'left' , backgroundColor: '#051e44', width: '100%', }}>
            <h2 style={{ fontSize: '25px', textAlign: 'left' , paddingLeft: '20px' , margin: '10px 0 10px 0' }}>Incident Summary</h2>
            <Table style={{ width: '80%',backgroundColor: '#59a1e4', margin: '20px auto', borderCollapse: 'collapse' }}>
                <TableHead>
                    <TableRow>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Open Incidents</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Pending Internal Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Pending BSA Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Returned by Internal Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Returned by BSA Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Closed Incidents</TableCell> 
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Total Incidents</TableCell>   
                    </TableRow>
                </TableHead>
                <TableRow>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>41</TableCell>
                </TableRow>
            </Table>
        </div>
        <div>{role}</div>
        <div style={{ textAlign: 'left' , backgroundColor: '#0a4424', width: '100%', padding: "10px " }}>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    width: "100%"
                }}
                >
                {/* LEFT */}
                <h2 style={{ fontSize: '25px', margin: '10px 0 0 20px' }}>
                    Incident Detail Table
                </h2>

                {/* RIGHT */}
                <div style={{ marginLeft: "auto", display: "flex", gap: "10px" , height: "40px" }}>
                    <TextField
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        variant="outlined"
                        placeholder="Search by Incident ID"
                        size="small"
                        sx={{ borderRadius: '10px' , right: "20px", backgroundColor: 'white', width: '200px' }}
                    />

                    <Button
                    variant="contained"
                    sx={{
                            backgroundColor: "red",
                            color: "black",
                            Width: "0px",   
                            height: "40px",   
                            right: "20px",    
                            borderRadius: "4px", 
                            '&:hover': {
                            backgroundColor: "darkred",
                            }
                        }}
                    onClick={() => {
                        setSearchText("");

                    }}>
                    X
                    </Button>
                </div>
            </div>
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