import React, { useRef } from 'react';
import ReactToPrint from 'react-to-print';

const TestPrint = () => {
    const printableRef = useRef();

    return (
        <div>
            <ReactToPrint
                trigger={() => <button>Print Test</button>}
                content={() => printableRef.current}
            />
            <div ref={printableRef} style={{ marginTop: 20, padding: 20, border: '1px solid black' }}>
                <h1>Test Content for Printing</h1>
                <p>This is a test page to confirm ReactToPrint is working.</p>
            </div>
        </div>
    );
};

export default TestPrint;
