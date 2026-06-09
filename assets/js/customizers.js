// Deep Customizers Sync Logic
        function applyMenuStylePreset(presetKey) {
            const preset = MenuStylePresets[presetKey];
            if (!preset) {
                showToast('Không tìm thấy phong cách này.');
                return;
            }

            changeBgColor(preset.bgColor);
            changeTextColor(preset.textColor);
            changeBorderColor(preset.borderColor);
            changeTitleFont(preset.titleFont);
            changeContentFont(preset.contentFont);
            changeOuterBorder(preset.border);
            changeTexture(preset.texture);
            changeConnectorStyle(preset.connector);
            changeDividerStyle(preset.divider);
            changeLogoIcon(preset.icon);
            changeLogoAlignment(preset.align);

            const textureSelect = document.getElementById('textureSelect');
            const borderStyleSelect = document.getElementById('borderStyleSelect');
            const connectorStyleSelect = document.getElementById('connectorStyleSelect');
            const dividerSelect = document.getElementById('dividerSelect');
            const logoIconSelect = document.getElementById('logoIconSelect');
            const logoAlignSelect = document.getElementById('logoAlignSelect');

            if (textureSelect) textureSelect.value = preset.texture;
            if (borderStyleSelect) borderStyleSelect.value = preset.border;
            if (connectorStyleSelect) connectorStyleSelect.value = preset.connector;
            if (dividerSelect) dividerSelect.value = preset.divider;
            if (logoIconSelect) logoIconSelect.value = preset.icon;
            if (logoAlignSelect) logoAlignSelect.value = preset.align;

            showToast(`�� �p d?ng phong c�ch ${preset.name}.`);
        }

        function changeBgColor(bgColor) {
            currentBgColor = bgColor;
            menuContainer.style.backgroundColor = bgColor;
            document.getElementById('bgColorInput').value = bgColor;
            
            const namesAndPrices = document.querySelectorAll('.item-name, .item-price');
            namesAndPrices.forEach(el => {
                el.style.backgroundColor = bgColor;
            });
        }

        function changeTextColor(color) {
            currentTextColor = color;
            document.getElementById('textColorInput').value = color;
            
            const elements = document.querySelectorAll(
                '.logo-text, .logo-sub, .section-title, .item-name, .item-desc, .item-price, .special-title, .bottom-deco'
            );
            elements.forEach(el => {
                el.style.color = color;
            });

            document.querySelectorAll('.theme-border-fill').forEach(el => {
                el.setAttribute('fill', color);
            });
        }

        function changeBorderColor(color) {
            currentBorderColor = color;
            document.getElementById('borderColorInput').value = color;

            menuContainer.style.borderColor = color;
            
            document.querySelectorAll('.divider-line, .theme-border-bg').forEach(el => {
                el.style.backgroundColor = color;
            });
            document.querySelectorAll('.divider-icon, .logo-icon, .hair-icon').forEach(el => {
                el.style.stroke = color;
            });
            document.querySelectorAll('.special-box').forEach(el => {
                el.style.borderColor = color;
            });
            document.querySelectorAll('.theme-border-stroke').forEach(el => {
                el.setAttribute('stroke', color);
            });
            document.querySelectorAll('.item::after').forEach(el => {
                el.style.borderBottomColor = color;
            });
            document.querySelectorAll('.section-title::after').forEach(el => {
                el.style.backgroundColor = color;
            });
        }

        // Fonts
        function changeTitleFont(fontStr) {
            document.querySelectorAll('.logo-text, .section-title, .special-title').forEach(el => {
                el.style.fontFamily = fontStr;
            });
            document.getElementById('titleFontSelect').value = fontStr;
        }

        function changeContentFont(fontStr) {
            document.querySelectorAll('.logo-sub, .item-name, .item-desc, .item-price, .bottom-deco').forEach(el => {
                el.style.fontFamily = fontStr;
            });
            document.getElementById('contentFontSelect').value = fontStr;
        }

        // Spacing and sizing adjustments
        function adjustFontSize(selector, sizeStr) {
            document.querySelectorAll(selector).forEach(el => {
                el.style.fontSize = sizeStr;
            });
        }

        function adjustCSSProperty(selector, property, value) {
            document.querySelectorAll(selector).forEach(el => {
                el.style[property] = value;
            });
        }

        // Logo aligner
        function changeLogoAlignment(align) {
            const logoSec = document.getElementById('logoSection');
            if (align === 'left') {
                logoSec.classList.add('align-left');
            } else {
                logoSec.classList.remove('align-left');
            }
        }

        // Outer borders
        function changeOuterBorder(borderClass) {
            const menu = document.getElementById('menuContainer');
            menu.className = 'menu-container ' + borderClass;
            // Re-apply border color to make sure classes sync properly
            changeBorderColor(currentBorderColor);
        }

        // Textures
        function changeTexture(textureName) {
            const pattern = BackgroundTextures[textureName] || 'none';
            if (pattern.startsWith('url')) {
                menuContainer.style.backgroundImage = pattern;
            } else {
                menuContainer.style.backgroundImage = 'none';
            }
        }

        // Connectors (dotted line)
        function changeConnectorStyle(styleName) {
            activeConnectorStyle = styleName;
            document.querySelectorAll('.item').forEach(el => {
                el.className = 'item ' + styleName;
            });
        }

        // Divider style options
        function changeDividerStyle(styleName) {
            const markup = SVGDividers[styleName] || SVGDividers.minimal;
            const topDiv = document.getElementById('dividerTop');
            const botDiv = document.getElementById('dividerBottom');
            
            topDiv.innerHTML = markup;
            botDiv.innerHTML = markup;
            
            // Reapply theme colors to new SVGs
            changeTextColor(currentTextColor);
            changeBorderColor(currentBorderColor);
        }

        // Logo Icon swapper
        function changeLogoIcon(iconName) {
            if (iconName === 'custom') {
                const customLogoInput = document.getElementById('customLogoInput');
                if (customLogoInput) customLogoInput.click();
                return;
            }

            const container = document.getElementById('logoIconContainer');
            container.innerHTML = SVGIcons[iconName] || '';
            changeTextColor(currentTextColor);
            changeBorderColor(currentBorderColor);
        }

        function uploadCustomLogo(file) {
            if (!file) return;

            if (!file.type.startsWith('image/')) {
                showToast('Vui lòng chọn file hình ảnh làm logo.');
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                const container = document.getElementById('logoIconContainer');
                container.innerHTML = `<img class="logo-icon custom-logo-image" src="${event.target.result}" alt="Logo">`;

                const logoIconSelect = document.getElementById('logoIconSelect');
                if (logoIconSelect) logoIconSelect.value = 'custom';

                showToast('Đã tải logo lên menu.');
            };
            reader.readAsDataURL(file);
        }

        function removeLogoIcon() {
            const container = document.getElementById('logoIconContainer');
            container.innerHTML = '';

            const logoIconSelect = document.getElementById('logoIconSelect');
            if (logoIconSelect) logoIconSelect.value = 'none';

            const customLogoInput = document.getElementById('customLogoInput');
            if (customLogoInput) customLogoInput.value = '';

            showToast('Đã xóa logo khỏi menu.');
        }

        // Layout Columns Customizer
        function toggleColumnLayout() {
            contentGrid.classList.toggle('single-column');
            const isSingle = contentGrid.classList.contains('single-column');
            
            if (isSingle) {
                const rightSections = Array.from(rightColumn.children);
                rightSections.forEach(sec => {
                    leftColumn.appendChild(sec);
                });
            } else {
                const allSections = Array.from(leftColumn.children);
                allSections.forEach((sec, idx) => {
                    if (idx % 2 !== 0) {
                        rightColumn.appendChild(sec);
                    }
                });
            }
            showToast(isSingle ? 'Đã chuyển sang layout 1 cột' : 'Đã chuyển sang layout 2 cột');
        }

        function goBack(e) {
            if (e) e.preventDefault();
            editorScreen.classList.remove('active');
            uploadScreen.classList.add('active');
        }

        function toggleReferenceColumn() {
            editorLayout.classList.toggle('ref-collapsed');
            setTimeout(autoFitZoom, 350);
        }

        function toggleSettingsColumn() {
            editorLayout.classList.toggle('conf-collapsed');
            setTimeout(autoFitZoom, 350);
        }

        function applyZoom(val) {
            menuScaleWrapper.style.transform = `scale(${val})`;
            zoomSlider.value = val;
        }

        function autoFitZoom() {
            if (!editorScreen.classList.contains('active')) return;
            const canvasColumn = document.querySelector('.canvas-column');
            const availableWidth = canvasColumn.clientWidth - 40;
            
            let zoomVal = availableWidth / 900;
            if (zoomVal > 1.2) zoomVal = 1.2;
            if (zoomVal < 0.4) zoomVal = 0.4;
            
            applyZoom(zoomVal.toFixed(2));
        }

