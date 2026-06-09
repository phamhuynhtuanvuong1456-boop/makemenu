function exportMenuPNG() {
            const logoTextEl = document.querySelector('.logo-text');
            const logoTitleClean = logoTextEl ? logoTextEl.textContent.trim().replace(/\s+/g, '-').toLowerCase() : 'vintage';
            
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const day = String(today.getDate()).padStart(2, '0');
            const fileName = `menu-${logoTitleClean}-${year}-${month}-${day}.png`;

            const originalZoom = zoomSlider.value;
            applyZoom(1);

            document.querySelectorAll('.section, .item').forEach(el => el.classList.remove('selected-edit'));

            const exportHiddenElements = document.querySelectorAll('.hide-on-export');
            exportHiddenElements.forEach(el => {
                el.style.visibility = 'hidden';
            });

            showToast('Đang khởi tạo hình ảnh...');

            setTimeout(() => {
                html2canvas(menuContainer, {
                    scale: 2,
                    useCORS: true,
                    backgroundColor: currentBgColor
                }).then(canvas => {
                    const link = document.createElement('a');
                    link.download = fileName;
                    link.href = canvas.toDataURL('image/png');
                    link.click();
                    
                    exportHiddenElements.forEach(el => {
                        el.style.visibility = 'visible';
                    });
                    applyZoom(originalZoom);
                    showToast('Đã tải xuống ảnh menu thành công!');
                }).catch(err => {
                    console.error(err);
                    showToast('Lỗi khi xuất ảnh!');
                    exportHiddenElements.forEach(el => {
                        el.style.visibility = 'visible';
                    });
                    applyZoom(originalZoom);
                });
            }, 100);
        }

