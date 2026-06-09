function createDefaultEmptyMenu() {
            const sec1 = createSectionNode("Cắt Tóc", [
                { name: "Cắt tóc nữ cơ bản", price: "150K", desc: "Tư vấn kiểu + gội + sấy" },
                { name: "Cắt tóc layer", price: "200K", desc: "Layer Hàn Quốc / curtain" },
                { name: "Cắt tóc ngắn pixie", price: "250K", desc: "Tomboy / pixie cá tính" }
            ]);
            leftColumn.appendChild(sec1);

            const sec2 = createSectionNode("Uốn Tóc", [
                { name: "Uốn xoăn lọn to", price: "800K", desc: "Sóng nước / body wave" },
                { name: "Uốn xoăn nhẹ", price: "700K", desc: "Curl loose / airy perm" },
                { name: "Uốn setting", price: "600K", desc: "Bồng bềnh / vintage curl" }
            ]);
            leftColumn.appendChild(sec2);

            const sec3 = createSectionNode("Nhuộm Tóc", [
                { name: "Nhuộm thời trang", price: "500K", desc: "Nâu, đen, đỏ, nâu hạt dẻ..." },
                { name: "Nhuộm highlight", price: "800K", desc: "Highlight / balayage / ombre" }
            ]);
            rightColumn.appendChild(sec3);

            const secSpecial = createSectionNode("Combo Ưu Đãi", [
                { name: "Combo Cắt + Gội + Hấp", price: "350K", desc: "" },
                { name: "Combo Nhuộm + Hấp + Cắt", price: "900K", desc: "" }
            ], true);
            rightColumn.appendChild(secSpecial);
        }

        function createSectionNode(titleText, itemsList, isSpecial = false) {
            const section = document.createElement('div');
            const lowerTitle = titleText.toLowerCase();
            
            if (isSpecial || lowerTitle.includes("combo") || lowerTitle.includes("ưu đãi") || lowerTitle.includes("đặc biệt")) {
                section.className = 'section special-box';
                section.innerHTML = `
                    <svg class="hair-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M30 80C30 40 40 20 50 20C60 20 70 40 70 80" stroke="${currentBorderColor}" stroke-width="2.5" fill="none" class="theme-border-stroke"/>
                        <path d="M35 80C35 50 42 30 50 30C58 30 65 50 65 80" stroke="${currentBorderColor}" stroke-width="1.5" fill="none" class="theme-border-stroke"/>
                        <path d="M40 80C40 55 45 40 50 40C55 40 60 55 60 80" stroke="${currentBorderColor}" stroke-width="1" fill="none" class="theme-border-stroke"/>
                        <ellipse cx="50" cy="18" rx="12" ry="6" fill="${currentTextColor}" opacity="0.3" class="theme-border-fill"/>
                        <path d="M25 85C30 80 35 82 40 85" stroke="${currentBorderColor}" stroke-width="1.5" fill="none" class="theme-border-stroke"/>
                        <path d="M60 85C65 82 70 80 75 85" stroke="${currentBorderColor}" stroke-width="1.5" fill="none" class="theme-border-stroke"/>
                        <circle cx="50" cy="15" r="3" fill="${currentTextColor}" class="theme-border-fill"/>
                    </svg>
                `;
            } else {
                section.className = 'section';
            }
            
            const deleteSectionBtn = document.createElement('button');
            deleteSectionBtn.className = 'section-delete-btn-quick hide-on-export';
            deleteSectionBtn.innerHTML = '🗑️ Xóa mục';
            deleteSectionBtn.onclick = (e) => {
                e.stopPropagation();
                if(confirm(`Bạn có chắc chắn muốn xóa danh mục này?`)) {
                    section.remove();
                }
            };
            section.appendChild(deleteSectionBtn);

            const title = document.createElement('div');
            title.className = section.classList.contains('special-box') ? 'special-title' : 'section-title';
            title.contentEditable = 'true';
            title.textContent = titleText;
            title.style.color = currentTextColor;
            section.appendChild(title);

            const itemsContainer = document.createElement('div');
            itemsContainer.className = 'items-container';

            itemsList.forEach(item => {
                const itemNode = createItemNode(item.name, item.price, item.desc);
                itemsContainer.appendChild(itemNode);
            });
            section.appendChild(itemsContainer);

            const addItemBtn = document.createElement('button');
            addItemBtn.className = 'add-item-btn-inline hide-on-export';
            addItemBtn.innerHTML = '➕ Thêm món';
            addItemBtn.onclick = () => {
                const newItem = createItemNode("Dịch vụ mới", "100K", "Mô tả ngắn");
                itemsContainer.appendChild(newItem);
                changeBgColor(currentBgColor);
            };
            section.appendChild(addItemBtn);

            section.addEventListener('click', (e) => {
                e.stopPropagation();
                document.querySelectorAll('.section, .item').forEach(el => el.classList.remove('selected-edit'));
                section.classList.add('selected-edit');
            });

            return section;
        }

        function createItemNode(nameText, priceText, descText) {
            const item = document.createElement('div');
            item.className = 'item ' + activeConnectorStyle;

            const quickDelete = document.createElement('button');
            quickDelete.className = 'delete-btn-quick hide-on-export';
            quickDelete.innerHTML = '🗑️';
            quickDelete.onclick = (e) => {
                e.stopPropagation();
                item.remove();
            };
            item.appendChild(quickDelete);

            const textWrapper = document.createElement('div');
            textWrapper.style.zIndex = "1";

            const nameSpan = document.createElement('span');
            nameSpan.className = 'item-name';
            nameSpan.contentEditable = 'true';
            nameSpan.textContent = nameText;
            nameSpan.style.backgroundColor = currentBgColor;
            nameSpan.style.color = currentTextColor;
            textWrapper.appendChild(nameSpan);

            const descSpan = document.createElement('span');
            descSpan.className = 'item-desc';
            descSpan.contentEditable = 'true';
            descSpan.textContent = descText;
            descSpan.style.color = currentTextColor;
            textWrapper.appendChild(descSpan);

            item.appendChild(textWrapper);

            const priceSpan = document.createElement('span');
            priceSpan.className = 'item-price';
            priceSpan.contentEditable = 'true';
            priceSpan.textContent = priceText;
            priceSpan.style.backgroundColor = currentBgColor;
            priceSpan.style.color = currentTextColor;
            item.appendChild(priceSpan);

            item.addEventListener('click', (e) => {
                e.stopPropagation();
                document.querySelectorAll('.section, .item').forEach(el => el.classList.remove('selected-edit'));
                item.classList.add('selected-edit');
            });

            return item;
        }

        function addNewSection() {
            const newSec = createSectionNode("Danh Mục Mới", [
                { name: "Dịch vụ mẫu", price: "0K", desc: "Mô tả dịch vụ mẫu" }
            ]);
            const isSingle = contentGrid.classList.contains('single-column');
            
            if (isSingle) {
                leftColumn.appendChild(newSec);
            } else {
                const leftCount = leftColumn.querySelectorAll('.section').length;
                const rightCount = rightColumn.querySelectorAll('.section').length;
                if (leftCount <= rightCount) {
                    leftColumn.appendChild(newSec);
                } else {
                    rightColumn.appendChild(newSec);
                }
            }
            
            changeBgColor(currentBgColor);
            changeTextColor(currentTextColor);
            changeBorderColor(currentBorderColor);
            showToast('Đã thêm một danh mục mới.');
        }

        function capitalizeFirstLetter(string) {
            if (!string) return '';
            return string.charAt(0).toUpperCase() + string.slice(1);
        }

