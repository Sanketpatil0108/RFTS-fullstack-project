import React from 'react';
import { Table, TableHead, TableRow, TableCell, TextField, Button } from '@mui/material';


function Home() {
    // const {role} = useContext(GlobalContext);
    const [searchText, setSearchText] = React.useState("");
    //const role = sessionStorage.getItem("userRole");
    return (
        <>
        <div style={{ textAlign: 'left' , backgroundColor: '#f1ebeb', width: '100%', }}>
            <h2 style={{ fontSize: '25px', textAlign: 'left' , paddingLeft: '20px' , margin: '10px 0 10px 0' }}>Incident Summary</h2>
            <Table sx={{ width: '80%',backgroundColor: '#59a1e4', margin: '20px auto', borderCollapse: 'collapse' }}>
                <TableHead
                    sx={{
                        backgroundColor: '#17837d'
                    }}
                >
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
                <TableRow
                    sx={{
                        backgroundColor: '#b6c0be'
                    }}
                >
                    <TableCell onClick={() => {alert("Open Incidents")}} style={{ color: 'blue', border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell onClick={() => {alert("Pending Internal Reviewer")}} style={{ color: 'blue', border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell onClick={() => {alert("Pending BSA Reviewer")}} style={{ color: 'blue', border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell onClick={() => {alert("Returned by Internal Reviewer")}} style={{ color: 'blue', border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell onClick={() => {alert("Returned by BSA Reviewer")}} style={{ color: 'blue', border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell onClick={() => {alert("Closed Incidents")}} style={{ color: 'blue', border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                    <TableCell onClick={() => {alert("Total Incidents")}} style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' ,color: 'blue' }}>41</TableCell>
                </TableRow>
            </Table>
        </div>
        {/* <div>{role}</div> */}
        <div style={{  textAlign: 'left' , backgroundColor: "#f1ebeb", width: '98.5%',height: "100%", padding: "10px" , paddingBottom: "75px" }}>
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
                        sx={{ borderRadius: '10px' , right: "20px", backgroundColor: 'white', width: '200px',color: 'black',placeholder: { color: 'black' },border: '1px solid black' }}
                    />

                    <Button
                    variant="contained"
                    sx={{
                        backgroundColor: "red",
                        color: "black",
                        size: "small",
                        fontSize: "18px",
                        padding: "5px 10px",  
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
                <Table sx={{width: '80%', backgroundColor: '#f0f1f3', margin: '20px auto', borderCollapse: 'collapse'}}>
                <TableHead
                    sx={{
                        backgroundColor: '#17837d'
                    }}
                >
                    <TableRow>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Open Incidents</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Pending Internal Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Pending BSA Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Returned by Internal Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Returned by BSA Reviewer</TableCell>
                        <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>Closed Incidents</TableCell>    
                    </TableRow>
                </TableHead>
                <TableRow
                    sx={{
                        backgroundColor: '#b6c0be'
                    }}
                >
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                </TableRow>
                <TableRow
                    sx={{
                        backgroundColor: '#b6c0be'
                    }}
                >
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                </TableRow>
                <TableRow
                    sx={{
                        backgroundColor: '#b6c0be'
                    }}
                >
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                </TableRow>
                <TableRow
                    sx={{
                        backgroundColor: '#b6c0be'
                    }}
                >
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                </TableRow>
                <TableRow
                    sx={{
                        backgroundColor: '#b6c0be'
                    }}
                >
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                </TableRow>
                <TableRow
                    sx={{
                        backgroundColor: '#b6c0be'
                    }}
                >
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                </TableRow>
                <TableRow
                    sx={{
                        backgroundColor: '#b6c0be'
                    }}
                >
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>10</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>5</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>3</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>2</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>1</TableCell>
                    <TableCell style={{ border: '1px solid black', padding: '8px' , textAlign: 'center' }}>20</TableCell>
                </TableRow>
                <TableRow
                    sx={{
                        backgroundColor: '#b6c0be'
                    }}
                >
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