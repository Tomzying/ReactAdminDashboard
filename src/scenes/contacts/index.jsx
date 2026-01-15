import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { mockDataContacts } from "../../data/mockData";
import Header from "../../components/Header.jsx";
import { tokens } from "../../theme";

const Contacts = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const columns = [
    { field: 'id', headerName: 'ID', flex: 0.5 },
    { field: "registrarId", headerName: "Registrar ID" },
    { field: 'name', headerName: 'Name', flex: 1, cellClassName: 'name-column--cell' },
    { field: 'age', headerName: 'Age', type: 'number', headerAlign: 'left', align: 'left' },
    { field: 'phone', headerName: 'Phone Number', flex: 1 },
    { field: 'email', headerName: 'Email', flex: 1 },
    { field: 'address', headerName: 'Address', flex: 1 },
    { field: 'city', headerName: 'City', flex: 1 },
    { field: 'zipCode', headerName: 'ZipCode', flex: 1 },
  ]

  return (
    <Box m='20px'>
      <Header title='CONTACTS' subtitle='List of the Contacts Information'></Header>
      <Box m="40px 0 0 0" height="75vh">
        <DataGrid
          rows={mockDataContacts}
          columns={columns}
          showToolbar
          checkboxSelection
          disableRowSelectionOnClick
          sx={{
            border: "none",

            "& .MuiDataGrid-cell": { borderBottom: "none" },
            "& .MuiDataGrid-virtualScroller": { backgroundColor: colors.primary[400] },
            "& .MuiDataGrid-footerContainer": {
              borderTop: "none",
              backgroundColor: colors.blueAccent[700],
            },

            "& .MuiDataGrid-topContainer, & .MuiDataGrid-container--top, & .MuiDataGrid-columnHeaders, & .MuiDataGrid-columnHeader": {
              backgroundColor: `${colors.blueAccent[700]} !important`,
            },

            "& .MuiDataGrid-columnSeparator": { display: "none" },

            "& .MuiDataGrid-toolbar": {
              backgroundColor: colors.primary[600], 
            },

            "& .MuiDataGrid-toolbar .MuiIconButton-root": {
              color: colors.grey[100],
            },

            "& .MuiDataGrid-toolbar .MuiSvgIcon-root": {
              color: colors.grey[100],
            },

            "& .MuiDataGrid-toolbar .MuiInputBase-input": {
              color: colors.grey[100],
            },

            "& .MuiDataGrid-toolbar .MuiOutlinedInput-notchedOutline": {
              borderColor: colors.grey[700],
            },

            "& .MuiDataGrid-columnHeaderCheckbox .MuiCheckbox-root": {
              color: colors.grey[100],
            },
            "& .MuiDataGrid-cellCheckbox .MuiCheckbox-root": {
              color: colors.grey[100],
            },
            "& .MuiCheckbox-root.Mui-checked": {
              color: colors.grey[100],
            },
          }}
        />
      </Box>
    </Box>
  )
}

export default Contacts;