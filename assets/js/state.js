// State variables
        let uploadedImageBase64 = '';
        let detectedMenuBase64 = '';
        let ocrReadyImageBase64 = '';
        let detectedMenuBounds = null;
        
        let extractedBgColor = '#e8dcc8';
        let extractedTextColor = '#4a3728';
        let extractedBorderColor = '#8b7355';

        let currentBgColor = '#e8dcc8';
        let currentTextColor = '#4a3728';
        let currentBorderColor = '#8b7355';
        
        let activeConnectorStyle = 'connector-dotted';
        
        // Element references
        const uploadScreen = document.getElementById('uploadScreen');
        const editorScreen = document.getElementById('editorScreen');
        const dropZone = document.getElementById('dropZone');
        const fileInput = document.getElementById('fileInput');
        const previewContainer = document.getElementById('previewContainer');
        const uploadPreview = document.getElementById('uploadPreview');
        const refImage = document.getElementById('refImage');
        const btnAnalyze = document.getElementById('btnAnalyze');
        const loadingOverlay = document.getElementById('loadingOverlay');
        const loadingText = document.getElementById('loadingText');
        const menuContainer = document.getElementById('menuContainer');
        const menuScaleWrapper = document.getElementById('menuScaleWrapper');
        const zoomSlider = document.getElementById('zoomSlider');
        const editorLayout = document.getElementById('editorLayout');
        const contentGrid = document.getElementById('contentGrid');
        
        // Color inputs
        const bgColorInput = document.getElementById('bgColorInput');
        const textColorInput = document.getElementById('textColorInput');
        const borderColorInput = document.getElementById('borderColorInput');
        
        // Dynamic Columns
        const leftColumn = document.getElementById('leftColumn');
        const rightColumn = document.getElementById('rightColumn');

