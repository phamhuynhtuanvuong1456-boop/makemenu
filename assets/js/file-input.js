function showToast(message) {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }

        function handleFileSelect(e) {
            if (e.target.files.length > 0) {
                processFile(e.target.files[0]);
            }
        }

        function processFile(file) {
            if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
                processPDF(file);
                return;
            }

            if (!file.type.startsWith('image/')) {
                showToast('Vui lòng chọn file hình ảnh hoặc file PDF.');
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                uploadedImageBase64 = event.target.result;
                uploadPreview.src = uploadedImageBase64;
                refImage.src = uploadedImageBase64;
                previewContainer.style.display = 'flex';
                showToast('Đã nhận hình ảnh thành công.');
                analyzeColors(uploadedImageBase64);
            };
            reader.readAsDataURL(file);
        }

        function processPDF(file) {
            loadingText.textContent = "Đang xử lý file PDF...";
            loadingOverlay.style.display = 'flex';

            const reader = new FileReader();
            reader.onload = function(event) {
                const typedarray = new Uint8Array(event.target.result);
                
                pdfjsLib.getDocument(typedarray).promise.then(pdf => {
                    return pdf.getPage(1);
                }).then(page => {
                    const viewport = page.getViewport({ scale: 2.0 });
                    const canvas = document.createElement('canvas');
                    const context = canvas.getContext('2d');
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;

                    const renderContext = {
                        canvasContext: context,
                        viewport: viewport
                    };

                    page.render(renderContext).promise.then(() => {
                        uploadedImageBase64 = canvas.toDataURL('image/png');
                        uploadPreview.src = uploadedImageBase64;
                        refImage.src = uploadedImageBase64;
                        previewContainer.style.display = 'flex';
                        loadingOverlay.style.display = 'none';
                        showToast('Đã trích xuất trang PDF thành ảnh.');
                        analyzeColors(uploadedImageBase64);
                    });
                }).catch(err => {
                    console.error(err);
                    loadingOverlay.style.display = 'none';
                    showToast('Lỗi khi đọc file PDF.');
                });
            };
            reader.readAsArrayBuffer(file);
        }

        // Color Extraction Logic
        function analyzeColors(base64Str) {
            const img = new Image();
            img.onload = () => {
                try {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    canvas.width = img.naturalWidth;
                    canvas.height = img.naturalHeight;
                    ctx.drawImage(img, 0, 0);

                    const w = canvas.width;
                    const h = canvas.height;
                    const corners = [
                        ctx.getImageData(5, 5, 1, 1).data,
                        ctx.getImageData(w - 5, 5, 1, 1).data,
                        ctx.getImageData(5, h - 5, 1, 1).data,
                        ctx.getImageData(w - 5, h - 5, 1, 1).data
                    ];
                    
                    let r = 0, g = 0, b = 0;
                    corners.forEach(c => { r += c[0]; g += c[1]; b += c[2]; });
                    r = Math.round(r / 4);
                    g = Math.round(g / 4);
                    b = Math.round(b / 4);
                    
                    extractedBgColor = rgbToHex(r, g, b);

                    const colorThief = new ColorThief();
                    const palette = colorThief.getPalette(img, 6);
                    if (palette && palette.length > 0) {
                        let bestText = palette[0];
                        let maxContrast = 0;
                        
                        palette.forEach(color => {
                            const contrast = getContrastRatio(color, [r,g,b]);
                            if (contrast > maxContrast) {
                                maxContrast = contrast;
                                bestText = color;
                            }
                        });
                        
                        extractedTextColor = rgbToHex(bestText[0], bestText[1], bestText[2]);
                        
                        let bestBorder = palette.find(color => {
                            const c = getContrastRatio(color, [r,g,b]);
                            return c > 2 && c < 5;
                        });
                        
                        if (bestBorder) {
                            extractedBorderColor = rgbToHex(bestBorder[0], bestBorder[1], bestBorder[2]);
                        } else {
                            extractedBorderColor = rgbToHex(
                                Math.round(bestText[0] * 0.7 + r * 0.3),
                                Math.round(bestText[1] * 0.7 + g * 0.3),
                                Math.round(bestText[2] * 0.7 + b * 0.3)
                            );
                        }
                    }
                } catch (e) {
                    console.error('Lỗi khi phân tích màu sắc: ', e);
                }
            };
            img.src = base64Str;
        }

        function getContrastRatio(rgb1, rgb2) {
            const l1 = getLuminance(rgb1[0], rgb1[1], rgb1[2]);
            const l2 = getLuminance(rgb2[0], rgb2[1], rgb2[2]);
            return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        }

        function getLuminance(r, g, b) {
            let [rs, gs, bs] = [r / 255, g / 255, b / 255];
            rs = rs <= 0.03928 ? rs / 12.92 : Math.pow((rs + 0.055) / 1.055, 2.4);
            gs = gs <= 0.03928 ? gs / 12.92 : Math.pow((gs + 0.055) / 1.055, 2.4);
            bs = bs <= 0.03928 ? bs / 12.92 : Math.pow((bs + 0.055) / 1.055, 2.4);
            return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
        }

        function rgbToHex(r, g, b) {
            return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
        }

        function applyAutoExtractedColors() {
            changeBgColor(extractedBgColor);
            changeTextColor(extractedTextColor);
            changeBorderColor(extractedBorderColor);
            showToast('Đã áp dụng màu trích xuất từ ảnh gốc.');
        }

