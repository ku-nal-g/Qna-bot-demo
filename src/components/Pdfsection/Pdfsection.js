import React, { useState, useEffect } from 'react';
import './Pdfsection.css';
import searching from '../../imgs/searching.svg';
import pdf from '../../imgs/pdf.svg';
import Group1 from '../../imgs/Group1.svg';
import zoom1 from '../../imgs/zoom1.svg';
import zoom2 from '../../imgs/zoom2.svg';
import axios from 'axios';
import { Worker, Viewer } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import { Button, Modal } from 'react-bootstrap';
import ReactJson from 'react-json-view'
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';

const Pdfsection = () => {
  const [uploadedDocs, setUploadDocs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [selectedPdfBlobUrl, setSelectedPdfBlobUrl] = useState(null);
  const [selectedJsonBlobUrl, setSelectedJsonBlobUrl] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const [showModal, setShowModal] = useState(false);

  const [showSummaryModal, setShowSummaryModal] = useState(false);

  const [summarziedContent, setSummarizedContent] = useState(null);

  const [isShowSummayLoading,setIsShowSummaryLoading]= useState(false);

  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('https://custom-qatar-backend-service.azurewebsites.net/list-files/');
        setUploadDocs(response.data['file list']);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleButtonClick = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSummaryButtonClick = () => {
    setShowSummaryModal(true);
  };

  const handleSummarCloseModal = () => {
    setShowSummaryModal(false);
  };

  const handlePdfClick = async (pdfItem) => {
    setSelectedPdf(pdfItem);
    getPdfBlobUrl(pdfItem);
    getJsonBlobUrl(pdfItem);
    getSummarizedContent(pdfItem);
    setSummarizedContent(null);
  };

  const getSummarizedContent = async (pdfItem) => {
    setIsShowSummaryLoading(true);
    const payload = {
      name: pdfItem['File Name'].split(".")[0]
    }
    try {
      const response = await axios.post("https://custom-qatar-backend-service.azurewebsites.net/sumarization", payload);
      setIsShowSummaryLoading(false);
      setSummarizedContent(response.data['response']);
    } catch (error) {
      console.error('Error fetching PDF:', error);
      setIsShowSummaryLoading(false);
    }
  };

  const getPdfBlobUrl = async (pdfItem) => {
    const pdfUrl = pdfItem['SAS_PDF_URL'];
    try {
      const response = await axios.get(pdfUrl, { responseType: 'blob' });
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const pdfBlobUrl = URL.createObjectURL(blob);
      setSelectedPdfBlobUrl(pdfBlobUrl);
    } catch (error) {
      console.error('Error fetching PDF:', error);
    }
  };

  const getJsonBlobUrl = async (pdfItem) => {
    const jsonUrl = pdfItem['SAS_JSON_URL'];
    try {
      const response = await axios.get(jsonUrl);
      setSelectedJsonBlobUrl(response.data);
    } catch (error) {
      console.error('Error fetching PDF:', error);
    }
  };

  const zoomIn = () => {
    setZoomLevel(zoomLevel + 0.1);
  };

  const zoomOut = () => {
    if (zoomLevel > 0.1) {
      setZoomLevel(zoomLevel - 0.1);
    }
  };

  const filteredPdfData = uploadedDocs.filter((pdfItem) =>
    pdfItem['File Name'].toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className='d-flex main-section'>
      <div className='left d-flex flex-column px-4 pt-3'>
        <div style={{ color: 'white', fontSize: '20px' }}>Select Document</div>
        <div className='py-3'>
          <input type="text" placeholder="Search" name="search" className='search-box w-100 position-relative' onChange={(e) => setSearchQuery(e.target.value)} />
          <img src={searching} alt='' className='searching' />
        </div>
        <div className='scrolling'>
          {isLoading ? (
            <div style={{ color: 'white', fontWeight: '600', fontSize: '18px' }}>Loading...</div>
          ) : (
            filteredPdfData.map((pdfItem, index) => (
              <div key={index} className='pdfs-div d-flex align-items-center px-3 mb-3' onClick={() => handlePdfClick(pdfItem)}>
                <img src={pdf} alt='' />
                <div className='d-flex flex-column ps-3'>
                  <div className='space'>{pdfItem['File Name']}</div>
                  <div style={{ fontSize: '12px', color: '#565656' }}>Date Modified: {pdfItem['Last Modified Time']}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className='right'>
        <div className='d-flex flex-column p-3 '>
          <div className='btn-div d-flex justify-content-between align-items-center'>
            <div style={{ fontSize: '20px', fontWeight: '500' }}>Document Preview</div>
            {
              selectedPdfBlobUrl ? (
                <div>
                  <button onClick={handleSummaryButtonClick} className='summary-btn'>View Summary</button>
                  <button onClick={handleButtonClick} className='view-json-extracted ms-2'>View Json</button>
                </div>
              ) : <></>
            }
          </div>
          <div style={{ fontSize: '14px' }}>{selectedPdf ? selectedPdf['File Name'] : ""}</div>
        </div>
        <div className='pdf-view mx-3 position-relative'>
          {selectedPdfBlobUrl ? (
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.js">
              <Viewer
                fileUrl={selectedPdfBlobUrl}
                plugins={[defaultLayoutPluginInstance]}
                defaultScale={zoomLevel}
              />
            </Worker>
          ) : (
            <div className='d-flex justify-content-center align-items-center' style={{ height: "80%" }}>
              <img src={Group1} alt='' style={{ height: "9rem" }} />
            </div>
          )}
        </div>
      </div>


      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Extracted Json File</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ReactJson src={selectedJsonBlobUrl} />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          {/* Additional buttons or actions can be added here */}
        </Modal.Footer>
      </Modal>

      <Modal show={showSummaryModal} onHide={handleSummarCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Summarized Content</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        {isShowSummayLoading ? (
            <div style={{ color: '#262626', fontWeight: '600', fontSize: '18px', textAlign: 'center' }}>...Loading</div>
          ) : (
          <div>
            <bdo dir="auto">{summarziedContent}</bdo>
          </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleSummarCloseModal}>
            Close
          </Button>
          {/* Additional buttons or actions can be added here */}
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Pdfsection;