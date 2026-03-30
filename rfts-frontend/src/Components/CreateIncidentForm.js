import React from "react";
import { useState } from "react";
import {
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Switch,
  FormLabel,
  Box,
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
    const navigate = useNavigate();

    const [data,setData] = useState({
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
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        age: "",
        gender: "",
        country: "",
        bio: "",
        agree: false,
        notifications: true,
        dob: "",
        file: null
    });

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        setFormData({
        ...formData,
        [name]:
            type === "checkbox"
            ? checked
            : type === "file"
            ? files[0]
            : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
    };

    const handleReset = () => {
        setFormData({
        name: "",
        email: "",
        password: "",
        age: "",
        gender: "",
        country: "",
        bio: "",
        agree: false,
        notifications: true,
        dob: "",
        file: null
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
                <Typography variant="h5" mb={2}>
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
                    value={data.branchName}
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
                    value={data.awareBy}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
            </Box>
            <Box  display="flex" gap={2}>
                <TextField 
                    label="Customer Name"
                    value={data.customerName}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
                <TextField 
                    label="Account Number"
                    value={data.accountNumber}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
                <TextField 
                    label="Social Security Number"
                    value={data.socialSecurityNumber}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
            </Box>
            <Box  display="flex" gap={3}>
                <TextField 
                    label="Description"
                    value={data.description}
                    onChange={handleChange}
                    required
                    sx={{width:"100%", margin:"10px 0px 10px 0px"}}
                />
            </Box>

            {/* Buttons */}
            <Box mt={3} display="flex" gap={2}>
                <Button type="submit" variant="contained" color="primary">
                Submit
                </Button>
                <Button variant="outlined" color="secondary" onClick={handleReset}>
                Reset
                </Button>
            </Box>
        </Box>

        </div>
    );
}

export default CreateIncidentForm;