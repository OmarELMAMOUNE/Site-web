// Base de données complète des montres Rolex avec tous les modèles du site officiel
const watches = [
    // LAND-DWELLER (Nouveau modèle 2025)
    { name: "Land-Dweller 40", ref: "127334-0001", image: "images/land-dweller-127334-0001.jpg" },
    { name: "Land-Dweller 40", ref: "127335-0001", image: "images/land-dweller-127335-0001.jpg" },
    { name: "Land-Dweller 36", ref: "127286TBR-0001", image: "images/land-dweller-127286tbr-0001.jpg" },
    { name: "Land-Dweller 36", ref: "127234-0001", image: "images/land-dweller-127234-0001.jpg" },
    // DAY-DATE
    { name: "Day-Date 40", ref: "228235-0055", image: "images/day-date-228235-0055.jpg" },
    { name: "Day-Date 40", ref: "228239-0033", image: "images/day-date-228239-0033.jpg" },
    { name: "Day-Date 40", ref: "228238-0042", image: "images/day-date-228238-0042.jpg" },
    { name: "Day-Date 40", ref: "228238-0069", image: "images/day-date-228238-0069.jpg" },
    { name: "Day-Date 40", ref: "228348RBR-0002", image: "images/day-date-228348rbr-0002.jpg" },
    { name: "Day-Date 36", ref: "128239-0005", image: "images/day-date-128239-0005.jpg" },
    { name: "Day-Date 36", ref: "128235-0009", image: "images/day-date-128235-0009.jpg" },
    // SKY-DWELLER
    { name: "Sky-Dweller", ref: "336935-0008", image: "images/sky-dweller-336935-0008.jpg" },
    { name: "Sky-Dweller", ref: "336935-0005", image: "images/sky-dweller-336935-0005.jpg" },
    { name: "Sky-Dweller", ref: "336934-0001", image: "images/sky-dweller-336934-0001.jpg" },
    // LADY-DATEJUST
    { name: "Lady-Datejust", ref: "279135RBR-0001", image: "images/lady-datejust-279135rbr-0001.jpg" },
    { name: "Lady-Datejust", ref: "279384RBR-0004", image: "images/lady-datejust-279384rbr-0004.jpg" },
    { name: "Lady-Datejust", ref: "279381RBR-0014", image: "images/lady-datejust-279381rbr-0014.jpg" },
    { name: "Lady-Datejust", ref: "279383RBR-0003", image: "images/lady-datejust-279383rbr-0003.jpg" },
    // DATEJUST
    { name: "Datejust 41", ref: "126333-0010", image: "images/datejust-126333-0010.jpg" },
    { name: "Datejust 41", ref: "126334-0014", image: "images/datejust-126334-0014.jpg" },
    { name: "Datejust 41", ref: "126334-0002", image: "images/datejust-126334-0002.jpg" },
    { name: "Datejust 41", ref: "126300-0005", image: "images/datejust-126300-0005.jpg" },
    { name: "Datejust 36", ref: "126234-0051", image: "images/datejust-126234-0051.jpg" },
    { name: "Datejust 36", ref: "126284RBR-0011", image: "images/datejust-126284rbr-0011.jpg" },
    { name: "Datejust 36", ref: "126203-0020", image: "images/datejust-126203-0020.jpg" },
    { name: "Datejust 36", ref: "126200-0002", image: "images/datejust-126200-0002.jpg" },
    { name: "Datejust 36", ref: "126231-0020", image: "images/datejust-126231-0020.jpg" },
    { name: "Datejust 31", ref: "278285RBR-0005", image: "images/datejust-278285rbr-0005.jpg" },
    { name: "Datejust 31", ref: "278241-0018", image: "images/datejust-278241-0018.jpg" },
    { name: "Datejust 31", ref: "278343RBR-0016", image: "images/datejust-278343rbr-0016.jpg" },
    // OYSTER PERPETUAL
    { name: "Oyster Perpetual 41", ref: "134300-0001", image: "images/oyster-perpetual-134300-0001.jpg" },
    { name: "Oyster Perpetual 41", ref: "134300-0003", image: "images/oyster-perpetual-134300-0003.jpg" },
    { name: "Oyster Perpetual 41", ref: "134300-0004", image: "images/oyster-perpetual-134300-0004.jpg" },
    { name: "Oyster Perpetual 41", ref: "134300-0005", image: "images/oyster-perpetual-134300-0005.jpg" },
    { name: "Oyster Perpetual 41", ref: "134300-0006", image: "images/oyster-perpetual-134300-0006.jpg" },
    { name: "Oyster Perpetual 41", ref: "134300-0007", image: "images/oyster-perpetual-134300-0007.jpg" },
    { name: "Oyster Perpetual 41", ref: "134300-0008", image: "images/oyster-perpetual-134300-0008.jpg" },
    // COSMOGRAPH DAYTONA
    { name: "Cosmograph Daytona", ref: "126500LN", image: "images/daytona-126500LN.jpg" },
    { name: "Cosmograph Daytona", ref: "126509", image: "images/daytona-126509.jpg" },
    { name: "Cosmograph Daytona", ref: "126508-0008", image: "images/daytona-126508-0008.jpg" },
    { name: "Cosmograph Daytona", ref: "126518LN-0014", image: "images/daytona-126518ln-0014.jpg" },
    { name: "Cosmograph Daytona", ref: "126503-0003", image: "images/daytona-126503-0003.jpg" },
    { name: "Cosmograph Daytona", ref: "126598TBR-0001", image: "images/daytona-126598tbr-0001.jpg" },
    { name: "Cosmograph Daytona", ref: "126505-0001", image: "images/daytona-126505-0001.jpg" },
    { name: "Cosmograph Daytona", ref: "126579RBR", image: "images/daytona-126579RBR.jpg" },
    { name: "Cosmograph Daytona", ref: "126589RBR-0001", image: "images/daytona-126589rbr-0001.jpg" },
    // SUBMARINER
    { name: "Submariner", ref: "124060-0001", image: "images/submariner-124060-0001.jpg" },
    { name: "Submariner Date", ref: "126610LN-0001", image: "images/submariner-126610ln-0001.jpg" },
    { name: "Submariner Date", ref: "126618LN-0002", image: "images/submariner-126618ln-0002.jpg" },
    { name: "Submariner Date", ref: "126619LB", image: "images/submariner-126619LB.jpg" },
    { name: "Submariner Date", ref: "126610LV", image: "images/submariner-126610LV.jpg" },
    { name: "Submariner Date", ref: "126613LB", image: "images/submariner-126613LB.jpg" },
    { name: "Submariner Date", ref: "126613LN", image: "images/submariner-126613LN.jpg" },
    // GMT-MASTER II
    { name: "GMT-Master II", ref: "126710GRNR-0004", image: "images/gmt-master-126710grnr-0004.jpg" },
    { name: "GMT-Master II", ref: "126710GRNR-0005", image: "images/gmt-master-126710grnr-0005.jpg" },
    { name: "GMT-Master II", ref: "126710BLNR-0003", image: "images/gmt-master-126710blnr-0003.jpg" },
    { name: "GMT-Master II", ref: "126710BLNR-0004", image: "images/gmt-master-126710blnr-0004.jpg" },
    { name: "GMT-Master II", ref: "126718GRNR-0001", image: "images/gmt-master-126718grnr-0001.jpg" },
    { name: "GMT-Master II", ref: "126720VTNR-0001", image: "images/gmt-master-126720vtnr-0001.jpg" },

    { name: "GMT-Master II", ref: "126710BLRO-0004", image: "images/gmt-master-126710BLRO.jpg" },
    { name: "GMT-Master II", ref: "126710BLRO-0005", image: "images/gmt-master-126710BLRO-0005.jpg" },


    { name: "GMT-Master II", ref: "126729VTNR", image: "images/gmt-master-126729vtnr-0001.jpg" }
    
    // YACHT-MASTER
    //{ name: "Yacht-Master 42", ref: "226627-0001", image: "images/yacht-master-226627-0001.jpg" },
    //{ name: "Yacht-Master 42", ref: "226659-0002", image: "images/yacht-master-226659-0002.jpg" },
    //{ name: "Yacht-Master 40", ref: "126622-0001", image: "images/yacht-master-126622-0001.jpg" },
    //{ name: "Yacht-Master 40", ref: "126621-0002", image: "images/yacht-master-126621-0002.jpg" },
    //{ name: "Yacht-Master 37", ref: "268622-0002", image: "images/yacht-master-268622-0002.jpg" },
    // EXPLORER
    //{ name: "Explorer II", ref: "226570-0001", image: "images/explorer-226570-0001.jpg" },
    // AIR-KING
    //{ name: "Air-King", ref: "126900-0001", image: "images/air-king-126900-0001.jpg" },
    // 1908
    //{ name: "1908", ref: "52508-0008", image: "images/1908-52508-0008.jpg" },
    //{ name: "1908", ref: "52506-0002", image: "images/1908-52506-0002.jpg" }
];

function createWatchCard(watch) {
    return `
        <div class="watch-card">
            <div class="watch-image">
                <img src="${watch.image}" alt="${watch.name} ${watch.ref}" onerror="this.onerror=null;this.src='data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs='">
            </div>
            <div class="watch-info">
                <div class="watch-name">${watch.name}</div>
                <div class="watch-ref">${watch.ref}</div>
            </div>
        </div>
    `;
}

// Générer la galerie au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    const gallery = document.getElementById('watchGallery');
    gallery.innerHTML = watches.map(watch => createWatchCard(watch)).join('');
});



