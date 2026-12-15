/**
 * Tệp cấu hình dữ liệu Menu & Danh mục.
 * Tách biệt hoàn toàn khỏi giao diện. Dễ dàng chuyển đổi sang gọi API (fetch) sau này.
 */

const SUUOI_DATA = {
    store: {
        name: 'SUU ƠI',
        descriptor: 'TEA & COFFEE',
        address: '263 Trần Xuân Soạn, Quận 7, TP.HCM',
        socialLinks: [
            { name: 'TikTok', url: 'https://www.tiktok.com/@suu.i.tea.coffee' },
            { name: 'Facebook', url: 'https://www.facebook.com/share/1CSA2fiLYa/' }
        ]
    },
    categories: [
        { id: 'tra-sua', name: 'Trà sữa', sortOrder: 1, isVisible: true },
        { id: 'matcha', name: 'Matcha', sortOrder: 2, isVisible: true },
        { id: 'tra-trai-cay', name: 'Trà trái cây', sortOrder: 3, isVisible: true },
        { id: 'ca-phe', name: 'Cà phê', sortOrder: 4, isVisible: true },
        { id: 'topping', name: 'Topping', sortOrder: 5, isVisible: true }
    ],
    menuItems: [
        {
            id: 'tra-sua-truyen-thong',
            name: 'Trà sữa truyền thống',
            categoryId: 'tra-sua',
            prices: [{ size: 'S', amount: 28000 }, { size: 'L', amount: 33000 }],
            image: 'images/tra_sua_truyen_thong.jpg',
            status: 'available',
            sortOrder: 1,
            tags: []
        },
        {
            id: 'olong-lai-sua',
            name: 'Ô long lài sữa',
            categoryId: 'tra-sua',
            prices: [{ size: 'S', amount: 25000 }, { size: 'L', amount: 30000 }],
            image: 'images/olong_sua_nhai.jpg',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'tra-sua-pho-mai-vien',
            name: 'Trà sữa phô mai viên',
            categoryId: 'tra-sua',
            prices: [{ size: 'S', amount: 32000 }, { size: 'L', amount: 38000 }],
            image: 'images/tra sửa phô mai viên.png',
            status: 'available',
            sortOrder: 3,
            tags: []
        },
        {
            id: 'matcha-latte',
            name: 'Matcha Latte',
            categoryId: 'matcha',
            prices: [{ size: 'S', amount: 27000 }, { size: 'L', amount: 33000 }],
            image: 'images/matcha latte.png',
            status: 'available',
            sortOrder: 1,
            tags: []
        },
        {
            id: 'matcha-cold-whisk',
            name: 'Matcha Cold Whisk',
            categoryId: 'matcha',
            prices: [{ size: 'S', amount: 27000 }, { size: 'L', amount: 33000 }],
            image: 'images/matcha-coldwisk.png',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'matcha-earl-grey',
            name: 'Matcha Earl Grey',
            categoryId: 'matcha',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/matcha early grey.png',
            status: 'available',
            sortOrder: 3,
            tags: []
        },
        {
            id: 'matcha-dau',
            name: 'Matcha Dâu',
            categoryId: 'matcha',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/matcha dâu.png',
            status: 'available',
            sortOrder: 4,
            tags: []
        },
        {
            id: 'matcha-xoai',
            name: 'Matcha Xoài',
            categoryId: 'matcha',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/matcha xoài.png',
            status: 'available',
            sortOrder: 5,
            tags: []
        },
        {
            id: 'hong-tra-sot-tac',
            name: 'Hồng trà sốt tắc',
            categoryId: 'tra-trai-cay',
            prices: [{ size: 'S', amount: 15000 }, { size: 'L', amount: 20000 }],
            image: 'images/hong_tra-sot-tat.png',
            status: 'available',
            sortOrder: 1,
            tags: []
        },
        {
            id: 'hong-tra-sot-chanh-day',
            name: 'Hồng trà sốt chanh dây',
            categoryId: 'tra-trai-cay',
            prices: [{ size: 'S', amount: 20000 }, { size: 'L', amount: 25000 }],
            image: 'images/hông trà sốt chanh dây.png',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'tra-dau-tay',
            name: 'Trà dâu tây',
            categoryId: 'tra-trai-cay',
            prices: [{ size: 'S', amount: 23000 }, { size: 'L', amount: 28000 }],
            image: 'images/tradautay.png',
            status: 'available',
            sortOrder: 3,
            tags: []
        },
        {
            id: 'tra-xoai-chanh-day',
            name: 'Trà xoài chanh dây',
            categoryId: 'tra-trai-cay',
            prices: [{ size: 'S', amount: 23000 }, { size: 'L', amount: 28000 }],
            image: 'images/daygiaytra-xoai-chanh-day.png',
            status: 'available',
            sortOrder: 4,
            tags: []
        },
        {
            id: 'tra-atiso',
            name: 'Trà atiso',
            categoryId: 'tra-trai-cay',
            prices: [{ size: 'S', amount: 23000 }, { size: 'L', amount: 28000 }],
            image: 'images/tra-atiso.jpg',
            status: 'available',
            sortOrder: 5,
            tags: []
        },
        {
            id: 'ca-phe-den',
            name: 'Cà phê đen',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 18000 }, { size: 'L', amount: 23000 }],
            image: 'images/cafe den.png',
            status: 'available',
            sortOrder: 1,
            tags: []
        },
        {
            id: 'ca-phe-sua',
            name: 'Cà phê sữa',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 20000 }, { size: 'L', amount: 25000 }],
            image: 'images/cafe sửa.png',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'bac-xiu',
            name: 'Bạc xỉu',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 22000 }, { size: 'L', amount: 27000 }],
            image: 'images/bạc xỉu đá.png',
            status: 'available',
            sortOrder: 3,
            tags: []
        },
        {
            id: 'ca-phe-ba-tuoc',
            name: 'Cà phê Bá tước',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/Cafe Bá Tước.png',
            status: 'available',
            sortOrder: 4,
            tags: []
        },
        {
            id: 'cold-brew-chanh-vang',
            name: 'Cold Brew chanh vàng',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/Coldbrew Chanh Vàng.jpg',
            status: 'available',
            sortOrder: 5,
            tags: []
        },
        {
            id: 'cold-brew-cam',
            name: 'Cold Brew cam',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/Coldbrew Cam.png',
            status: 'available',
            sortOrder: 6,
            tags: []
        },
        {
            id: 'phindi-hanh-nhan',
            name: 'Phindi hạnh nhân',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/PhinDi Hạnh Nhân.png',
            status: 'available',
            sortOrder: 7,
            tags: []
        },
        {
            id: 'pho-mai-vien',
            name: 'Phô mai viên',
            categoryId: 'topping',
            price: 10000,
            priceUnit: '/ 4 viên',
            image: 'images/pho mai viên mới.png',
            status: 'available',
            sortOrder: 1,
            tags: []
        },
        {
            id: 'tran-chau-den',
            name: 'Trân châu đen',
            categoryId: 'topping',
            price: 5000,
            image: 'images/chân chau den trang.png',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'tran-chau-trang',
            name: 'Trân châu trắng',
            categoryId: 'topping',
            price: 5000,
            image: 'images/chân chau den trang.png',
            status: 'available',
            sortOrder: 3,
            tags: []
        },
        {
            id: 'hat-no-cu-nang',
            name: 'Hạt nổ củ năng',
            categoryId: 'topping',
            price: 6000,
            image: 'images/Hạt nổ củ năng.png',
            status: 'available',
            sortOrder: 4,
            tags: []
        },
        {
            id: 'suong-sao',
            name: 'Sương sáo',
            categoryId: 'topping',
            price: 5000,
            image: 'images/sương sáo.png',
            status: 'available',
            sortOrder: 5,
            tags: []
        },
        {
            id: 'thach-ca-phe',
            name: 'Thạch cà phê',
            categoryId: 'topping',
            price: 5000,
            image: 'images/thạch cafe.png',
            status: 'available',
            sortOrder: 6,
            tags: []
        },
        {
            id: 'tran-chau-matcha-pho-mai',
            name: 'Trân châu matcha phô mai',
            categoryId: 'topping',
            price: 10000,
            image: 'images/Trân châu matcha phô ma.png',
            status: 'available',
            sortOrder: 7,
            tags: []
        }
    ]
};
