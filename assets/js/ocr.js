// Tesseract OCR integration with menu-region detection and image cleanup.
async function startOCRAnalysis() {
    if (!uploadedImageBase64) {
        showToast('Chưa có dữ liệu phân tích!');
        return;
    }

    loadingText.textContent = 'Đang tìm vùng menu trong ảnh...';
    loadingOverlay.style.display = 'flex';

    try {
        const imagePack = await prepareMenuImageForOCR(uploadedImageBase64);
        detectedMenuBase64 = imagePack.menuImage;
        ocrReadyImageBase64 = imagePack.ocrImage;
        detectedMenuBounds = imagePack.bounds;

        refImage.src = detectedMenuBase64 || uploadedImageBase64;
        analyzeColors(detectedMenuBase64 || uploadedImageBase64);

        loadingText.textContent = 'Đang chạy OCR trên vùng menu đã nhận diện...';
        const worker = await Tesseract.createWorker('vie+eng');
        const ret = await worker.recognize(ocrReadyImageBase64 || detectedMenuBase64 || uploadedImageBase64);
        await worker.terminate();

        const recognizedText = ret.data.text;
        let detectedColumns = 1;

        try {
            detectedColumns = analyzeColumnsFromBbox(ret.data.lines);
        } catch (e) {
            console.log('Không thể phân tích số cột.', e);
        }

        reconstructMenuFromText(recognizedText, detectedColumns);

        uploadScreen.classList.remove('active');
        editorScreen.classList.add('active');

        applyAutoExtractedColors();
        setTimeout(autoFitZoom, 50);
        showToast(imagePack.wasCropped ? 'Đã nhận diện vùng menu và phục dựng xong.' : 'Đã phục dựng menu từ toàn ảnh.');
    } catch (err) {
        console.error(err);
        showToast('Không đọc được chữ. Đã tạo menu trống.');
        reconstructMenuFromText('', 2);
        applyAutoExtractedColors();

        uploadScreen.classList.remove('active');
        editorScreen.classList.add('active');
        setTimeout(autoFitZoom, 50);
    } finally {
        loadingOverlay.style.display = 'none';
    }
}

function loadImageElement(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

async function prepareMenuImageForOCR(base64Str) {
    const img = await loadImageElement(base64Str);
    const sourceCanvas = document.createElement('canvas');
    const sourceCtx = sourceCanvas.getContext('2d', { willReadFrequently: true });

    sourceCanvas.width = img.naturalWidth;
    sourceCanvas.height = img.naturalHeight;
    sourceCtx.drawImage(img, 0, 0);

    const bounds = detectMenuBounds(sourceCanvas);
    const crop = cropCanvas(sourceCanvas, bounds);
    const ocrCanvas = createOcrCanvas(crop.canvas);

    return {
        bounds,
        wasCropped: crop.wasCropped,
        menuImage: crop.canvas.toDataURL('image/png'),
        ocrImage: ocrCanvas.toDataURL('image/png')
    };
}

function detectMenuBounds(canvas) {
    const maxScanWidth = 720;
    const scale = Math.min(1, maxScanWidth / canvas.width);
    const scanCanvas = document.createElement('canvas');
    const scanCtx = scanCanvas.getContext('2d', { willReadFrequently: true });

    scanCanvas.width = Math.max(1, Math.round(canvas.width * scale));
    scanCanvas.height = Math.max(1, Math.round(canvas.height * scale));
    scanCtx.drawImage(canvas, 0, 0, scanCanvas.width, scanCanvas.height);

    const w = scanCanvas.width;
    const h = scanCanvas.height;
    const data = scanCtx.getImageData(0, 0, w, h).data;
    const bg = estimateOuterBackground(data, w, h);
    const minArea = Math.max(12, Math.round(Math.min(w, h) * 0.018));

    let minX = w;
    let minY = h;
    let maxX = 0;
    let maxY = 0;
    let hits = 0;

    for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const diff = colorDistance(r, g, b, bg.r, bg.g, bg.b);
            const lum = luminance255(r, g, b);
            const sat = saturation(r, g, b);
            const isLikelyMenuPixel = diff > 34 || lum < 80 || sat > 0.24;

            if (isLikelyMenuPixel) {
                minX = Math.min(minX, x);
                minY = Math.min(minY, y);
                maxX = Math.max(maxX, x);
                maxY = Math.max(maxY, y);
                hits++;
            }
        }
    }

    const scanArea = (w * h) / 4;
    if (hits < scanArea * 0.015 || minX >= maxX || minY >= maxY) {
        return fullCanvasBounds(canvas);
    }

    minX = Math.max(0, minX - minArea);
    minY = Math.max(0, minY - minArea);
    maxX = Math.min(w, maxX + minArea);
    maxY = Math.min(h, maxY + minArea);

    const cropWidthRatio = (maxX - minX) / w;
    const cropHeightRatio = (maxY - minY) / h;
    if (cropWidthRatio > 0.94 && cropHeightRatio > 0.94) {
        return fullCanvasBounds(canvas);
    }

    return {
        x: Math.round(minX / scale),
        y: Math.round(minY / scale),
        width: Math.round((maxX - minX) / scale),
        height: Math.round((maxY - minY) / scale)
    };
}

function estimateOuterBackground(data, w, h) {
    const samples = [];
    const marginX = Math.max(1, Math.round(w * 0.08));
    const marginY = Math.max(1, Math.round(h * 0.08));
    const points = [
        [marginX, marginY],
        [w - marginX, marginY],
        [marginX, h - marginY],
        [w - marginX, h - marginY],
        [Math.round(w / 2), marginY],
        [Math.round(w / 2), h - marginY]
    ];

    points.forEach(([x, y]) => {
        const px = Math.max(0, Math.min(w - 1, x));
        const py = Math.max(0, Math.min(h - 1, y));
        const idx = (py * w + px) * 4;
        samples.push({ r: data[idx], g: data[idx + 1], b: data[idx + 2] });
    });

    samples.sort((a, b) => luminance255(b.r, b.g, b.b) - luminance255(a.r, a.g, a.b));
    const picked = samples.slice(0, Math.max(3, Math.ceil(samples.length / 2)));

    return picked.reduce((acc, c) => {
        acc.r += c.r / picked.length;
        acc.g += c.g / picked.length;
        acc.b += c.b / picked.length;
        return acc;
    }, { r: 0, g: 0, b: 0 });
}

function fullCanvasBounds(canvas) {
    return { x: 0, y: 0, width: canvas.width, height: canvas.height };
}

function cropCanvas(sourceCanvas, bounds) {
    const x = Math.max(0, Math.min(sourceCanvas.width - 1, bounds.x));
    const y = Math.max(0, Math.min(sourceCanvas.height - 1, bounds.y));
    const width = Math.max(1, Math.min(sourceCanvas.width - x, bounds.width));
    const height = Math.max(1, Math.min(sourceCanvas.height - y, bounds.height));
    const cropCanvasEl = document.createElement('canvas');
    const cropCtx = cropCanvasEl.getContext('2d');

    cropCanvasEl.width = width;
    cropCanvasEl.height = height;
    cropCtx.drawImage(sourceCanvas, x, y, width, height, 0, 0, width, height);

    return {
        canvas: cropCanvasEl,
        wasCropped: width < sourceCanvas.width * 0.94 || height < sourceCanvas.height * 0.94
    };
}

function createOcrCanvas(sourceCanvas) {
    const maxWidth = 1600;
    const scale = sourceCanvas.width > maxWidth ? maxWidth / sourceCanvas.width : 1;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    canvas.width = Math.max(1, Math.round(sourceCanvas.width * scale));
    canvas.height = Math.max(1, Math.round(sourceCanvas.height * scale));
    ctx.drawImage(sourceCanvas, 0, 0, canvas.width, canvas.height);

    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = image.data;

    for (let i = 0; i < data.length; i += 4) {
        const gray = luminance255(data[i], data[i + 1], data[i + 2]);
        const contrast = Math.max(0, Math.min(255, (gray - 128) * 1.55 + 128));
        const cleaned = contrast > 202 ? 255 : contrast < 92 ? 0 : contrast;
        data[i] = cleaned;
        data[i + 1] = cleaned;
        data[i + 2] = cleaned;
    }

    ctx.putImageData(image, 0, 0);
    return canvas;
}

function luminance255(r, g, b) {
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function saturation(r, g, b) {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (max === 0) return 0;
    return (max - min) / max;
}

function colorDistance(r1, g1, b1, r2, g2, b2) {
    const dr = r1 - r2;
    const dg = g1 - g2;
    const db = b1 - b2;
    return Math.sqrt(dr * dr + dg * dg + db * db);
}

function analyzeColumnsFromBbox(lines) {
    if (!lines || lines.length === 0) return 1;

    let maxX = 0;
    lines.forEach(line => {
        if (line.bbox && line.bbox.x1 > maxX) maxX = line.bbox.x1;
    });

    if (maxX === 0) return 1;

    const midX = maxX / 2;
    let leftSideCount = 0;
    let rightSideCount = 0;

    lines.forEach(line => {
        if (line.bbox) {
            if (line.bbox.x1 < midX * 0.95) {
                leftSideCount++;
            } else if (line.bbox.x0 > midX * 1.05) {
                rightSideCount++;
            }
        }
    });

    if (leftSideCount > 4 && rightSideCount > 4) {
        return 2;
    }
    return 1;
}

function reconstructMenuFromText(text, detectedColumns) {
    leftColumn.innerHTML = '';
    rightColumn.innerHTML = '';
    contentGrid.classList.remove('single-column');

    if (!text || text.trim().length === 0) {
        createDefaultEmptyMenu();
        return;
    }

    const lines = text.split('\n')
        .map(l => l.trim())
        .filter(l => l.length > 0);

    let sectionsData = [];
    let currentSection = null;

    lines.forEach((line) => {
        const hasPricePattern = /([0-9.,]+)\s*(K|k|đ|VND|d|c|\$|Liên hệ)/i.test(line) ||
            /Liên\s*hệ/i.test(line) ||
            /\b\d{1,3}\.\d{3}\b/.test(line) ||
            /\b\d{2,3}K\b/i.test(line);

        if (!hasPricePattern) {
            if (line.length < 35 && !/\d/.test(line)) {
                currentSection = {
                    title: capitalizeFirstLetter(line),
                    items: []
                };
                sectionsData.push(currentSection);
            } else if (currentSection && currentSection.items.length > 0) {
                const lastItem = currentSection.items[currentSection.items.length - 1];
                if (!lastItem.desc) {
                    lastItem.desc = line;
                } else {
                    lastItem.desc += ' | ' + line;
                }
            }
        } else {
            let name = line;
            let price = 'Liên hệ';
            const priceRegex = /([0-9.,]+\s*(?:K|k|đ|VND|d|c|\$))|(Liên\s*hệ)/i;
            const match = line.match(priceRegex);

            if (match) {
                price = match[0];
                name = line.replace(price, '').trim();
                name = name.replace(/[.-]+$/, '').trim();
            }

            if (!currentSection) {
                currentSection = {
                    title: 'Dịch vụ chung',
                    items: []
                };
                sectionsData.push(currentSection);
            }

            currentSection.items.push({
                name: capitalizeFirstLetter(name),
                price: price,
                desc: ''
            });
        }
    });

    if (sectionsData.length === 0) {
        createDefaultEmptyMenu();
        return;
    }

    sectionsData.forEach((sec) => {
        const secHTML = createSectionNode(sec.title, sec.items);
        leftColumn.appendChild(secHTML);
    });

    if (detectedColumns === 2) {
        const allSections = Array.from(leftColumn.children);
        allSections.forEach((sec, idx) => {
            if (idx % 2 !== 0) {
                rightColumn.appendChild(sec);
            }
        });
    } else {
        contentGrid.classList.add('single-column');
    }
}
