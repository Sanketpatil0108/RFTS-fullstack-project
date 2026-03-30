import { Button} from "@mui/material";
import { TextField } from "@mui/material";
import React from "react";

function Report23({selectedReport}) {
    const [fromDate, setFromDate] = React.useState("");
    const [toDate, setToDate] = React.useState("");
    return (
        <div >            
            {/* Filter by Date Range  */}
            <div style={{display:'flex', flexDirection:'row', gap:'20px', alignItems:'flex-start', margin:"20px"}}>
                <TextField
                    label="Start Date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    type="date"
                    size="small"
                />
                <TextField
                    label="End Date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    type="date"
                    size="small"
                />
                <Button variant="contained" style={{ backgroundColor: '#273379', height: '38px',  }}>
                    Filter
                </Button>
            </div>

            <h1>RedFlag Report by BSA</h1>
            <p>This is the content of the RedFlag Report by BSA.</p>
        </div>
    );
}

export default Report23;