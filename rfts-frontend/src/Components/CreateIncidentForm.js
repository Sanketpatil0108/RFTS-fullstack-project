import React from "react";
import { useState } from "react";
import {
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Box,
  Checkbox,
  Typography
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import GlobalContext from "./GlobalContext";

function CreateIncidentForm() {
    const {userName} = useContext(GlobalContext);
    const getTodayDate = () => {
        return new Date().toISOString().split("T")[0];
    };
    const [currentDate, setCurrentDate] = useState(getTodayDate());
    const [selectedIR, setSelectedIR] = useState("");
    const navigate = useNavigate();

    const [formData,setformData] = useState({
        createdBy: "",
        branchName: "",
        dateReported: "",
        awareBy: "",
        customerName: "",
        accountNumber: "",
        socialSecurityNumber: "",
        description: "",
        waitingForDocuments: ""
    })

    const handleChange = (e) => {
        console.log(e.target.name, e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log(formformData);
    };

    const handleReset = () => {
        setformData({
            createdBy: "",
            branchName: "",
            dateReported: "",
            awareBy: "",
            customerName: "",
            accountNumber: "",
            socialSecurityNumber: "",
            description: "",
            waitingForDocuments: ""
        });
    };
    
    return (
        <div style={{ backgroundColor:"#f1ebeb", margin:"20px 75px 65px 75px", width:"90% ", paddingBottom:"30px"}}>
            {/* Form fields and submit button will go here */}
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ maxWidth: '90%', margin: "auto", mt: 5 }}
            >
                <Typography variant="h4" mb={2}>
                    Create Incident Form
                </Typography>
            <Box   display="flex" gap={2}>
                <TextField 
                    label="Incident Created By"
                    value={userName}
                    onChange={handleChange}
                    disabled
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
                <TextField 
                    label="Branch Name"
                    value={formData.branchName}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
                <TextField 
                    label="Date Reported"
                    value={currentDate}
                    onChange={handleChange}
                    disabled
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
                <TextField 
                    label="Who made you aware ?"
                    value={formData.awareBy}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
            </Box>
                <Typography variant="h6" fontWeight="bold" align="left" >
                    Customer Details
                </Typography>
            <Box  display="flex" gap={2}>
                <TextField 
                    label="Customer Name"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
                <TextField 
                    label="Account Number"
                    value={formData.accountNumber}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
                <TextField 
                    label="Social Security Number"
                    value={formData.socialSecurityNumber}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
            </Box>
            <Box  display="flex" gap={3}>
                <TextField 
                    label="Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
            </Box>
                <Typography variant="h6" fontWeight="bold" align="center" >
                    RED FLAGS AS PER ISSUE CATEGORY
                </Typography>
            <Box  display="flex"  alignItems="center">
                <Checkbox  label="Waiting for documents" value={formData.waitingForDocuments} onChange={handleChange} sx={{margin:"10px 0px 10px 0px", color:"#105daf", '&.Mui-checked': {color: '#105daf'}}}/>
                <Typography variant="h8" fontWeight={500} sx={{margin:"10px 0px 10px 0px"}}>
                        Waiting for Documents/Information
                </Typography>
            </Box>
            <Box  display="flex" gap={3}>
                <Button variant="contained" color="black"  onClick={() => navigate("/Home")} sx={{color:"white", backgroundColor:"#105daf",height: "35px",   width:"10%", margin:"10px 0px 10px 0px", '&:hover':{backgroundColor:"#cc1414"}}}>
                    Back
                </Button>
                <Button variant="contained" color="black " sx={{color:"white", backgroundColor:"#105daf",height: "35px", width:"30%", margin:"10px 0px 10px 40%", '&:hover':{backgroundColor:"#114781"}}}>
                    Save as Draft 
                </Button>
                <FormControl sx={{height: "40px", minWidth: "200px" }}>
                    <InputLabel sx={{color:"white", fontSize:"15px"}}>SELECT  IR</InputLabel>
                    <Select value={selectedIR} onChange={(e) => setSelectedIR(e.target.value)} sx={{height:"35px", margin:"10px 0px 10px 0px",color:"white",backgroundColor:"#105daf",'&:hover':{backgroundColor:"#114781"}}}>
                        <MenuItem value="IR1">IR1</MenuItem>
                        <MenuItem value="IR2">IR2</MenuItem>
                        <MenuItem value="IR3">IR3</MenuItem>
                    </Select>
                </FormControl>
                <Button variant="contained" color="black" onSubmit={()=>{handleReset()}} sx={{color:"white", backgroundColor:"#105daf",height: "35px", width:"20%", margin:"10px 0px 10px 0px", '&:hover':{backgroundColor:"#10854e"}}}>
                    Submit
                </Button>
            </Box>
        </Box>
        </div>
        
    );
}

export default CreateIncidentForm;