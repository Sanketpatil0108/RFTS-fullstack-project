import { Button, MenuItem, Select } from "@mui/material";
import React from "react";
import { Routes, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Report1 from "./Reports/Report1";
import Report21 from "./Reports/Report21";
import Report22 from "./Reports/Report22";
import Report23 from "./Reports/Report23";
import Report3 from "./Reports/Report3";


function Reports() {

    const [selectedReport, setSelectedReport] = React.useState("");
    const Navigate = useNavigate();

    return (
    <>
    <div style={{
        backgroundColor: "gray",
        display: "flex",
        flexDirection: "row",          // row layout
        justifyContent: "flex-start",  // LEFT alignment horizontally
        alignItems: "center",          // vertical alignment
        gap: "10px",
        width: "100%",
        maxHeight: "50px",
        padding: "5px 0px 5px 30px",
    }}> 
        <Button variant="contained"  style={{ backgroundColor: '#273379',height: '30px', margin: '10px'  }}
            onClick={()=>{
                setSelectedReport("Report1");
                Navigate("/Reports/Report1")
            }}>
           Incident Status Report
        </Button>
        <Select placeholder="Report 2" label="Report 2" style={{ backgroundColor: '#273379', color: 'white', height: '30px', width: '150px', margin: '10px' }}>   
            <MenuItem value="report2.1" style={{ color: "black" }}
                onClick={()=>{
                    setSelectedReport("Report21");
                    Navigate("/Reports/Report21")}}>
                Report 2.1
            </MenuItem>
            <MenuItem value="report2.2" style={{ color: "black" }}
                onClick={()=>{
                    setSelectedReport("Report22");
                    Navigate("/Reports/Report22")}}>
                Report 2.2
            </MenuItem>
            <MenuItem value="report2.3" style={{ color: "black" }}
                onClick={()=>{
                    setSelectedReport("Report23");
                    Navigate("/Reports/Report23")
                }}>
                Report 2.3
            </MenuItem>
        </Select>
        <Button  variant="contained"  style={{ backgroundColor: '#273379',height: '30px', margin: '10px' }}
        onClick={()=>{
                setSelectedReport("Report3");
                Navigate("/Reports/Report3")
            }}>
            Branch Report
        </Button>
    </div>
    
     {/* Heading and download buttons */}
    <div style={{
        backgroundColor: "#e95cc6",
        display: "flex",
        flexDirection: "row",          // row layout
        justifyContent: "flex-start",  // LEFT alignment horizontally
        alignItems: "center",          // vertical alignment 
        width: "100%",
        }}>
        <h2 style={{margin:'10px 10px 10px 25px'}}>Detailed {selectedReport} Table</h2>
        <div style={{ marginLeft: "auto", display: "flex", gap: "10px" }}>
        <Button alignContent="right" variant="contained"  style={{ backgroundColor:'orange',color: 'black', fontSize: '12px', height: '20px', width: '20px', margin: '10px 5px 10px 20px' }}>
            Pdf 
        </Button>
        <Button alignContent="right" variant="contained"  style={{ backgroundColor:'orange',color: 'black', fontSize: '12px', height: '20px', width: '20px', margin: '10px 20px 10px 5px' }}>
            Excel
        </Button>
        </div>
    </div>

    <div style={{ backgroundColor: '#5f5a5a', width: "100%"}}>
        <Routes>
            <Route path="/Report1" element={<Report1 selectedReport={selectedReport}/>} />
            <Route path="/Report21" element={<Report21 selectedReport={selectedReport}/>} />
            <Route path="/Report22" element={<Report22 selectedReport={selectedReport}/>} />
            <Route path="/Report23" element={<Report23 selectedReport={selectedReport}/>} />
            <Route path="/Report3" element={<Report3 selectedReport={selectedReport}/>} />
        </Routes>
    </div>
    </>
    )
}

export default Reports;