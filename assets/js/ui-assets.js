// SVG Constants for Icons
        const SVGIcons = {
            scissors: `
                <svg class="logo-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M30 25C30 25 45 45 50 50" stroke="${currentBorderColor}" stroke-width="3" stroke-linecap="round" class="theme-border-stroke"/>
                    <path d="M70 25C70 25 55 45 50 50" stroke="${currentBorderColor}" stroke-width="3" stroke-linecap="round" class="theme-border-stroke"/>
                    <circle cx="25" cy="25" r="8" stroke="${currentBorderColor}" stroke-width="2.5" fill="none" class="theme-border-stroke"/>
                    <circle cx="75" cy="25" r="8" stroke="${currentBorderColor}" stroke-width="2.5" fill="none" class="theme-border-stroke"/>
                    <circle cx="25" cy="25" r="3" fill="${currentTextColor}" class="theme-border-fill"/>
                    <circle cx="75" cy="25" r="3" fill="${currentTextColor}" class="theme-border-fill"/>
                    <path d="M50 50L50 85" stroke="${currentBorderColor}" stroke-width="3" stroke-linecap="round" class="theme-border-stroke"/>
                    <path d="M50 85C50 85 35 90 30 95" stroke="${currentBorderColor}" stroke-width="2" stroke-linecap="round" class="theme-border-stroke"/>
                    <path d="M50 85C50 85 65 90 70 95" stroke="${currentBorderColor}" stroke-width="2" stroke-linecap="round" class="theme-border-stroke"/>
                </svg>
            `,
            lotus: `
                <svg class="logo-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 20C40 35 30 50 30 65C30 75 39 80 50 80C61 80 70 75 70 65C70 50 60 35 50 20Z" stroke="${currentBorderColor}" stroke-width="2.5" class="theme-border-stroke"/>
                    <path d="M50 35C45 45 38 55 38 65C38 72 43 75 50 75C57 75 62 72 62 65C62 55 55 45 50 35Z" stroke="${currentBorderColor}" stroke-width="1.5" class="theme-border-stroke"/>
                    <path d="M50 80C30 80 20 65 20 60C25 58 35 62 45 68" stroke="${currentBorderColor}" stroke-width="2" class="theme-border-stroke"/>
                    <path d="M50 80C70 80 80 65 80 60C75 58 65 62 55 68" stroke="${currentBorderColor}" stroke-width="2" class="theme-border-stroke"/>
                </svg>
            `,
            forkspoon: `
                <svg class="logo-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <!-- Fork -->
                    <path d="M35 15L35 45M30 15L30 35M40 15L40 35" stroke="${currentBorderColor}" stroke-width="2.5" stroke-linecap="round" class="theme-border-stroke"/>
                    <path d="M28 35C28 45 42 45 42 35" stroke="${currentBorderColor}" stroke-width="2.5" class="theme-border-stroke"/>
                    <path d="M35 44L35 85" stroke="${currentBorderColor}" stroke-width="3" stroke-linecap="round" class="theme-border-stroke"/>
                    <!-- Spoon -->
                    <path d="M65 15C58 15 58 45 65 45C72 45 72 15 65 15Z" stroke="${currentBorderColor}" stroke-width="2.5" fill="none" class="theme-border-stroke"/>
                    <path d="M65 44L65 85" stroke="${currentBorderColor}" stroke-width="3" stroke-linecap="round" class="theme-border-stroke"/>
                </svg>
            `,
            coffee: `
                <svg class="logo-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <!-- Coffee Cup -->
                    <path d="M25 35H70V65C70 73 63 80 55 80H40C32 80 25 73 25 65V35Z" stroke="${currentBorderColor}" stroke-width="3" class="theme-border-stroke"/>
                    <!-- Handle -->
                    <path d="M70 42C75 42 80 46 80 52C80 58 75 62 70 62" stroke="${currentBorderColor}" stroke-width="3" class="theme-border-stroke"/>
                    <!-- Steam -->
                    <path d="M35 25C37 20 35 15 37 10" stroke="${currentBorderColor}" stroke-width="2.5" stroke-linecap="round" class="theme-border-stroke"/>
                    <path d="M47 25C49 20 47 15 49 10" stroke="${currentBorderColor}" stroke-width="2.5" stroke-linecap="round" class="theme-border-stroke"/>
                    <path d="M59 25C61 20 59 15 61 10" stroke="${currentBorderColor}" stroke-width="2.5" stroke-linecap="round" class="theme-border-stroke"/>
                </svg>
            `,
            none: ``
        };

        const SVGDividers = {
            classic: `
                <div class="divider-line theme-border-bg"></div>
                <svg class="divider-icon" viewBox="0 0 24 24" fill="none" stroke="${currentBorderColor}" stroke-width="1.5">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" class="theme-border-stroke"/>
                    <path d="M8 12s1.5 2 4 2 4-2 4-2" class="theme-border-stroke"/>
                    <circle cx="9" cy="9" r="1" fill="${currentTextColor}" class="theme-border-fill"/>
                    <circle cx="15" cy="9" r="1" fill="${currentTextColor}" class="theme-border-fill"/>
                </svg>
                <div class="divider-line theme-border-bg"></div>
            `,
            floral: `
                <div class="divider-line theme-border-bg"></div>
                <svg class="divider-icon" viewBox="0 0 24 24" fill="none" stroke="${currentBorderColor}" stroke-width="1.5" style="width:40px;height:40px;">
                    <path d="M12 22C12 22 12 10 2 10M12 14C17 10 22 14 22 14M12 10C15 6 18 2 18 2" class="theme-border-stroke" stroke-linecap="round"/>
                </svg>
                <div class="divider-line theme-border-bg"></div>
            `,
            diamond: `
                <div class="divider-line theme-border-bg"></div>
                <svg class="divider-icon" viewBox="0 0 24 24" fill="none" stroke="${currentBorderColor}" stroke-width="1.5">
                    <path d="M12 2L2 12L12 22L22 12Z" class="theme-border-stroke" fill="none"/>
                    <path d="M12 7L7 12L12 17L17 12Z" class="theme-border-stroke" fill="${currentTextColor}"/>
                </svg>
                <div class="divider-line theme-border-bg"></div>
            `,
            minimal: `
                <div class="divider-line theme-border-bg" style="height:2px;"></div>
            `
        };

        const BackgroundTextures = {
            dots: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z' fill='%23d4c4a8' fill-opacity='0.2' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            none: `none`,
            kraft: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Cpath d='M1 3h1v1H1V3zm2-2h1v1H3V1z' fill='%235a3e2b' fill-opacity='0.05'/%3E%3C/svg%3E")`,
            grunge: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`
        };

        const MenuStylePresets = {
            'minimal-premium': {
                name: 'Minimal Premium',
                bgColor: '#f7f4ee',
                textColor: '#202020',
                borderColor: '#b8a46a',
                titleFont: "'Playfair Display', 'Noto Serif', serif",
                contentFont: "'Montserrat', 'Be Vietnam Pro', sans-serif",
                border: 'border-none',
                texture: 'none',
                connector: 'connector-none',
                divider: 'minimal',
                icon: 'none',
                align: 'left'
            },
            'luxury-dark': {
                name: 'Luxury Dark',
                bgColor: '#151313',
                textColor: '#f5ead6',
                borderColor: '#c69c53',
                titleFont: "'Cinzel', 'Noto Serif', serif",
                contentFont: "'Playfair Display', 'Noto Serif', serif",
                border: 'border-double',
                texture: 'none',
                connector: 'connector-solid',
                divider: 'diamond',
                icon: 'none',
                align: 'center'
            },
            'botanical-spa': {
                name: 'Botanical Spa',
                bgColor: '#edf3e8',
                textColor: '#2f4737',
                borderColor: '#9fb37f',
                titleFont: "'Noto Serif', serif",
                contentFont: "'Cormorant Garamond', 'Noto Serif', serif",
                border: 'border-double',
                texture: 'dots',
                connector: 'connector-dotted',
                divider: 'floral',
                icon: 'lotus',
                align: 'center'
            },
            'paris-bistro': {
                name: 'Paris Bistro',
                bgColor: '#fff7e8',
                textColor: '#312018',
                borderColor: '#b83232',
                titleFont: "'Playfair Display', 'Noto Serif', serif",
                contentFont: "'Cormorant Garamond', 'Noto Serif', serif",
                border: 'border-dashed',
                texture: 'none',
                connector: 'connector-dashed',
                divider: 'classic',
                icon: 'forkspoon',
                align: 'center'
            },
            'korean-pastel': {
                name: 'Korean Pastel',
                bgColor: '#fff1f4',
                textColor: '#4d3b43',
                borderColor: '#d88fa3',
                titleFont: "'Be Vietnam Pro', sans-serif",
                contentFont: "'Montserrat', 'Be Vietnam Pro', sans-serif",
                border: 'border-none',
                texture: 'none',
                connector: 'connector-none',
                divider: 'minimal',
                icon: 'none',
                align: 'left'
            },
            'craft-cafe': {
                name: 'Craft Cafe',
                bgColor: '#d9c3a3',
                textColor: '#3c2618',
                borderColor: '#7b4f2d',
                titleFont: "'Montserrat', 'Be Vietnam Pro', sans-serif",
                contentFont: "'Cormorant Garamond', 'Noto Serif', serif",
                border: 'border-thick',
                texture: 'kraft',
                connector: 'connector-dashed',
                divider: 'minimal',
                icon: 'coffee',
                align: 'left'
            },
            'neon-barber': {
                name: 'Neon Barber',
                bgColor: '#101820',
                textColor: '#f2f7ff',
                borderColor: '#00b8ff',
                titleFont: "'Cinzel', 'Noto Serif', serif",
                contentFont: "'Montserrat', 'Be Vietnam Pro', sans-serif",
                border: 'border-thick',
                texture: 'none',
                connector: 'connector-solid',
                divider: 'diamond',
                icon: 'scissors',
                align: 'center'
            },
            'editorial-serif': {
                name: 'Editorial Serif',
                bgColor: '#fbfaf6',
                textColor: '#111111',
                borderColor: '#d1d1c7',
                titleFont: "'Noto Serif', serif",
                contentFont: "'Montserrat', 'Be Vietnam Pro', sans-serif",
                border: 'border-none',
                texture: 'none',
                connector: 'connector-solid',
                divider: 'minimal',
                icon: 'none',
                align: 'left'
            }
        };

