import { Button, MenuItem, Select, FormControl, InputLabel } from "@mui/material";
import React from "react";
import { Routes, Route } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import IncidentStatusReport from "./Reports/IncidentStatusReport";
import AssessmentRemarkReport from "./Reports/AssessmentRemarkReport";
import RedFlagReportIR from "./Reports/RedFlagReportIR";
import RedFlagReportBSA from "./Reports/RedFlagReportBSA";
import BranchReport from "./Reports/BranchReport";


function Reports() {

    const [selectedReport, setSelectedReport] = React.useState("");
    const Navigate = useNavigate();

    return (
    <>
    <div style={{
        backgroundColor: "#f1ebeb",
        display: "flex",
        flexDirection: "row",          // row layout
        justifyContent: "flex-start",  // LEFT alignment horizontally
        alignItems: "center",          // vertical alignment
        gap: "10px",
        width: "97%",
        maxHeight: "50px",
        padding: "5px 0px 5px 30px",
    }}> 
        <Button variant="contained"  style={{ fontSize:"14px", width: '230px', backgroundColor: selectedReport === "IncidentStatus" ? "#188029" : "#17837d", height: '30px', margin: '10px'  }}
            onClick={()=>{
                setSelectedReport("IncidentStatus");
                Navigate("/Reports/IncidentStatus")
            }}
            >
           Incident Status Report
        </Button>
        <FormControl style={{ width: '250px' }}>
            <InputLabel style={{ fontSize:"14px", color: 'white' }}>RISK COMMITTEE REPORT</InputLabel>
            <Select placeholder="Risk Committee Report" label="Report 2" style={{ fontSize:"14px", width: "250px",  backgroundColor: selectedReport === "RedFlagReportIR" || selectedReport === "AssessmentRemark" || selectedReport === "RedFlagReportBSA" ? "#188029" : "#17837d", color: 'white', height : '30px', margin: '10px 15px 10px 0px' }}>   

                <MenuItem value="report2.1" style={{ fontSize:"15px",color: "black" }}
                    onClick={()=>{
                        setSelectedReport("AssessmentRemark");
                        Navigate("/Reports/AssessmentRemark")}}>
                    Assessment Remark Report
                </MenuItem>
                <MenuItem value="report2.2" style={{fontSize:"15px", color: "black" }}
                    onClick={()=>{
                        setSelectedReport("RedFlagReportIR");
                        Navigate("/Reports/RedFlagReportIR")}}>
                    RedFlag Report by IR
                </MenuItem>
                <MenuItem value="report2.3" style={{ fontSize:"15px",color: "black" }}
                    onClick={()=>{
                        setSelectedReport("RedFlagReportBSA");
                        Navigate("/Reports/RedFlagReportBSA")
                    }}>
                    RedFlag Report by BSA
                </MenuItem>
            </Select>
        </FormControl>
        <Button  variant="contained"  style={{fontSize:"14px",width: '225px', backgroundColor: selectedReport === "BranchReport" ? "#188029" : "#17837d" , height: '30px', margin: '10px' }}
        onClick={()=>{
                setSelectedReport("BranchReport");
                Navigate("/Reports/BranchReport")
            }}>
            Branch/Dept Report
        </Button>
    </div>
    
     {/* Heading and download buttons */}
    <div style={{
        backgroundColor: "#fafafa",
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

    <div style={{ backgroundColor: '#fafafa', width: "100%"}}>
        <Routes>
            <Route path="/IncidentStatus" element={<IncidentStatusReport selectedReport={selectedReport}/>} />
            <Route path="/AssessmentRemark" element={<AssessmentRemarkReport selectedReport={selectedReport}/>} />
            <Route path="/RedFlagReportIR" element={<RedFlagReportIR selectedReport={selectedReport}/>} />
            <Route path="/RedFlagReportBSA" element={<RedFlagReportBSA selectedReport={selectedReport}/>} />
            <Route path="/BranchReport" element={<BranchReport selectedReport={selectedReport}/>} />
        </Routes>
    </div>
    </>
    )
}

export default Reports;