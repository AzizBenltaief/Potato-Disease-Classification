import React, { useState, useEffect } from "react";
import axios from "axios";

import {
  AppBar, Toolbar, Typography, Avatar, Container,
  Card, CardContent, CardActionArea, CardMedia,
  Grid, TableContainer, Table, TableBody, TableHead, TableRow, TableCell,
  Paper, CircularProgress, Button
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { DropzoneArea } from "mui-file-dropzone";
import cblogo from "./cblogo.PNG";
import image from "./bg.png";
import ClearIcon from '@mui/icons-material/Clear';
import { common } from '@mui/material/colors';


const ColorButton = styled(Button)(({ theme }) => ({
  color: theme.palette.getContrastText(common.white),
  backgroundColor: common.white,
  '&:hover': {
    backgroundColor: '#ffffff7a',
  },
}));

const sxStyles = {
  grow: { flexGrow: 1 },
  clearButton: {
    width: "-webkit-fill-available",
    borderRadius: "15px",
    padding: "15px 22px",
    color: "#000000a6",
    fontSize: "20px",
    fontWeight: 900,
  },
  root: { maxWidth: 345, flexGrow: 1 },
  media: { height: 400 },
  paper: { p: 2, m: 'auto', maxWidth: 500 },
  gridContainer: { justifyContent: "center", p: "4em 1em 0 1em" },
  mainContainer: {
    backgroundImage: `url(${image})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    height: "93vh",
    mt: "8px",
  },
  imageCard: {
    m: 'auto',
    maxWidth: 400,
    height: 500,
    backgroundColor: 'transparent',
    boxShadow: '0px 9px 70px 0px rgb(0 0 0 / 30%)',
    borderRadius: '15px',
  },
  imageCardEmpty: { height: 'auto' },
  noImage: { m: 'auto', width: 400, height: 400 },
  input: { display: 'none' },
  uploadIcon: { background: 'white' },
  tableContainer: { backgroundColor: 'transparent', boxShadow: 'none' },
  table: { backgroundColor: 'transparent' },
  tableHead: { backgroundColor: 'transparent' },
  tableRow: { backgroundColor: 'transparent' },
  tableCell: {
    fontSize: '22px',
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    color: '#000000a6',
    fontWeight: 'bolder',
    p: '1px 24px 1px 16px',
  },
  tableCell1: {
    fontSize: '14px',
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    color: '#000000a6',
    fontWeight: 'bolder',
    p: '1px 24px 1px 16px',
  },
  tableBody: { backgroundColor: 'transparent' },
  text: { color: 'white', textAlign: 'center' },
  buttonGrid: { maxWidth: 416, width: "100%" },
  detail: {
    backgroundColor: 'white',
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
  },
  appbar: { background: '#be6a77', boxShadow: 'none', color: 'white' },
  loader: { color: '#be6a77' },
  dropzone: {
    backgroundColor: 'transparent !important',
    boxShadow: 'none !important',
    border: '2px dashed rgba(255, 255, 255, 0.5)',
    color: 'white',
  },

};

export const ImageUpload = () => {
  const [selectedFile, setSelectedFile] = useState();
  const [preview, setPreview] = useState();
  const [data, setData] = useState();
  const [image, setImage] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  let confidence = 0;

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000/predict";

  const sendFile = async () => {
    if (image && apiUrl) {
      const formData = new FormData();
      formData.append("file", selectedFile);
      try {
        const res = await axios.post(apiUrl, formData);
        if (res.status === 200) setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsloading(false);
      }
    }
  };



  const clearData = () => {
    setData(null);
    setImage(false);
    setSelectedFile(null);
    setPreview(null);
  };

  useEffect(() => {
    if (!selectedFile) {
      setPreview(undefined);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);
  }, [selectedFile]);

  useEffect(() => {
    if (!preview) {
      return;
    }
    setIsloading(true);
    sendFile();
  }, [preview]);

  const onSelectFile = (files) => {
    if (!files || files.length === 0) {
      setSelectedFile(undefined);
      setImage(false);
      setData(undefined);
      return;
    }
    setSelectedFile(files[0]);
    setData(undefined);
    setImage(true);
  };

  if (data) {
    confidence = (parseFloat(data.confidence) * 100).toFixed(2);
  }

  return (
    <React.Fragment>
      <AppBar position="static" sx={sxStyles.appbar}>
        <Toolbar>
          <Typography sx={sxStyles.title} variant="h6" noWrap>
            Potato Disease Classification
          </Typography>
          <div sx={sxStyles.grow} />
        </Toolbar>
      </AppBar>
      <Container maxWidth={false} sx={sxStyles.mainContainer} disableGutters={true}>
        <Grid
          sx={sxStyles.gridContainer}
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
          spacing={2}
        >
          <Grid item xs={12}>
            <Card sx={`${sxStyles.imageCard} ${!image ? sxStyles.imageCardEmpty : ''}`}>
              {image && <CardActionArea>
                <CardMedia
                  sx={sxStyles.media}
                  image={preview}
                  component="img"
                  title="Contemplative Reptile"
                />
              </CardActionArea>
              }
              {!image && <CardContent sx={sxStyles.content}>
                <DropzoneArea
                  acceptedFiles={['image/*']}
                  dropzoneText={"Drag and drop an image of a potato plant leaf to process"}
                  onChange={onSelectFile}
                  sx={sxStyles.dropzone}
                />
              </CardContent>}
              {data && <CardContent sx={sxStyles.detail}>
                <TableContainer component={Paper} sx={sxStyles.tableContainer}>
                  <Table sx={sxStyles.table} size="small" aria-label="simple table">
                    <TableHead sx={sxStyles.tableHead}>
                      <TableRow sx={sxStyles.tableRow}>
                        <TableCell sx={sxStyles.tableCell1}>Label:</TableCell>
                        <TableCell align="right" sx={sxStyles.tableCell1}>Confidence:</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody sx={sxStyles.tableBody}>
                      <TableRow sx={sxStyles.tableRow}>
                        <TableCell component="th" scope="row" sx={sxStyles.tableCell}>
                          {data.class}
                        </TableCell>
                        <TableCell align="right" sx={sxStyles.tableCell}>{confidence}%</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>}
              {isLoading && <CardContent sx={sxStyles.detail}>
                <CircularProgress color="secondary" sx={sxStyles.loader} />
                <Typography sx={sxStyles.title} variant="h6" noWrap>
                  Processing
                </Typography>
              </CardContent>}
            </Card>
          </Grid>
          {data &&
            <Grid item sx={sxStyles.buttonGrid} >

              <ColorButton
                variant="contained"
                sx={sxStyles.clearButton}
                color="primary"
                component="span"
                size="large"
                onClick={clearData}
                startIcon={<ClearIcon fontSize="large" />}
              >
                Clear
              </ColorButton>

            </Grid>}
        </Grid >
      </Container >
    </React.Fragment >
  );
};