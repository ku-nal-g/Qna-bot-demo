import React, { useState, useEffect } from 'react';
import { Worker, Viewer } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';
import axios from 'axios';

const PdfViewer = ({ pdf , zoomLevel, }) => {
    // const [fileList, setFilelist] = useState('')
    const [blobUrl, setBlobUrl] = useState('');
    const scaledWidth = 100 * zoomLevel; 
  const scaledHeight = 100 * zoomLevel;
    const defaultLayoutPluginInstance = defaultLayoutPlugin();
    // const [pdfUrl, setPdfUrl] = useState('https://www.antennahouse.com/hubfs/xsl-fo-sample/pdf/basic-link-1.pdf');
    const [pdfUrl, setPdfUrl] = useState('')

    
    
//   const fetchFunction = async () => {
//     const requestOptions = {
//         method: "GET",
//         redirect: "follow"
//       };
       
//       fetch("https://custom-qatar-backend-service.azurewebsites.net/list-files/", requestOptions)
//         .then((response) => response.text())
//         .then((result) => setFilelist(result))
//         .catch((error) => console.error(error));
//   }


//   useEffect(() => {
//     fetchFunction()
    
// }, []);
// console.log(fileList)

    useEffect(() => {
        if (pdfUrl) {
            // Update scale whenever zoomLevel changes
            const viewerContainer = document.querySelector('.rpv-core__viewer');
            if (viewerContainer) {
                viewerContainer.style.transform = `scale(${zoomLevel})`;
                viewerContainer.style.transformOrigin = 'top left';
            }
        }
    }, [zoomLevel, pdfUrl]);
  
    useEffect(() => {
        const fetchPdf = async () => {
          try {
            const response = await axios.get(pdfUrl, { responseType: 'blob' });
            const blob = new Blob([response.data], { type: 'application/pdf' });
            setBlobUrl(URL.createObjectURL(blob));
            console.log(blobUrl,'aaaaaa')
          } catch (error) {
            console.error('Error fetching PDF:', error);
          }
        };
     
        fetchPdf();
     
        // Cleanup function to revoke the Blob URL when component unmounts
        return () => {
          URL.revokeObjectURL(blobUrl);
        };
      }, [pdfUrl]);
      
    // const fetchPdfUrl = async (pdfName) => {
    //     try {
    //         const response = await fetch(`your-api-endpoint/${pdfName}`);
    //         if (!response.ok) {
    //             throw new Error('Failed to fetch PDF');
    //         }
    //         const contentType = response.headers.get('content-type');
    //         if (!contentType || !contentType.includes('application/json')) {
    //             throw new Error('Invalid response format: expected JSON');
    //         }
    //         const data = await response.json();
    //         setPdfUrl(data.pdfUrl);
    //     } catch (error) {
    //         console.error('Error fetching PDF:', error);
    //     }
    // };

    return (
        // <div style={{ width: scaledWidth + '%', height: scaledHeight + '%' }}>
        <div>
            {pdfUrl && (
                <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.js">
                        <Viewer
                            fileUrl={blobUrl}
                            plugins={[defaultLayoutPluginInstance]}
                            defaultScale={zoomLevel}

                        />
                    </Worker>
            )}
        </div>
    );
};

export default PdfViewer;