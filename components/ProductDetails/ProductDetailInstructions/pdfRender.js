import React, { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import styles from "./pdfRendere.module.css";
import { BsZoomIn, BsZoomOut } from "react-icons/bs";
import "react-pdf/dist/Page/TextLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.js",
  import.meta.url
).toString();

const MyPDFViewer = ({ pdfFile }) => {
  const [pdfData, setPdfData] = useState(null);
  const [scale, setScale] = useState(1);

  const [numPages, setNumPages] = useState();
  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }
  // Fetch PDF data using your preferred method
  useEffect(() => {
    // ... fetch PDF data from an API or file
    setPdfData(pdfFile);
  }, [pdfFile]);

  const handleZoomIn = () => {
    setScale((prevScale) => Math.min(prevScale * 1.2, 3)); // Limit max zoom
  };

  const handleZoomOut = () => {
    setScale((prevScale) => Math.max(prevScale / 1.2, 0.8)); // Limit min zoom
  };

  useEffect(() => {
    const pdfPage = document.querySelector(".react-pdf__Document");
    if (pdfPage) {
      pdfPage.style.transform = `scale(${scale})`;
    }
  }, [scale]);

  if (!pdfData) {
    return <div>Loading PDF...</div>;
  }

  return (
    <div className={styles.pdfContainerOuter}>
      <Document
        file={pdfData}
        className={styles.pdfContainer}
        onLoadSuccess={onDocumentLoadSuccess}
      >
        {Array.from(new Array(numPages), (el, index) => (
          <Page
            key={`page_${index + 1}`}
            pageNumber={index + 1}
            className={styles.singlePagePdf}
            scale={1.0}
          />
        ))}
      </Document>

      <div className={styles.zoom_icon}>
        <button onClick={handleZoomIn}>
          <BsZoomIn size={20} style={{ background: "transparent" }} />
        </button>
        <button onClick={handleZoomOut}>
          <BsZoomOut size={20} />
        </button>

        
      </div>
    </div>
  );
};

export default MyPDFViewer;
