/**
 * Tệp cấu hình dữ liệu cửa hàng & Menu SUU ƠI Tea & Coffee.
 * Tách biệt khỏi giao diện để dễ cập nhật và mở rộng về sau.
 */

const SUUOI_DATA = {
    store: {
        name: 'SUU ƠI',
        descriptor: 'TEA & COFFEE',
        fullName: 'SUU ƠI Tea & Coffee',
        address: '263 Trần Xuân Soạn, Quận 7, TP. Hồ Chí Minh',
        mapQuery: '263 Trần Xuân Soạn, Quận 7, TP. Hồ Chí Minh',
        phoneDisplay: '0346 450 546',
        phoneHref: 'tel:+84346450546',
        hours: 'Mở cửa cả ngày',
        priceNote: 'Chỉ từ 15K',
        socialLinks: [
            {
                id: 'tiktok',
                name: 'TikTok',
                handle: '@suu.i.tea.coffee',
                url: 'https://www.tiktok.com/@suu.i.tea.coffee'
            },
            {
                id: 'facebook',
                name: 'Facebook',
                handle: 'SUU ƠI Tea & Coffee',
                url: 'https://www.facebook.com/share/1CSA2fiLYa/'
            }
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
            image: 'images/menu-webp/tra-sua-truyen-thong.webp',
            status: 'available',
            sortOrder: 1,
            tags: []
        },
        {
            id: 'olong-lai-sua',
            name: 'Ô long lài sữa',
            categoryId: 'tra-sua',
            prices: [{ size: 'S', amount: 25000 }, { size: 'L', amount: 30000 }],
            image: 'images/menu-webp/olong-lai-sua.webp',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'tra-sua-pho-mai-vien',
            name: 'Trà sữa phô mai viên',
            categoryId: 'tra-sua',
            prices: [{ size: 'S', amount: 32000 }, { size: 'L', amount: 38000 }],
            image: 'images/menu-webp/tra-sua-pho-mai-vien.webp',
            status: 'available',
            sortOrder: 3,
            tags: []
        },
        {
            id: 'matcha-latte',
            name: 'Matcha Latte',
            categoryId: 'matcha',
            prices: [{ size: 'S', amount: 27000 }, { size: 'L', amount: 33000 }],
            image: 'images/menu-webp/matcha-latte.webp',
            status: 'available',
            sortOrder: 1,
            tags: []
        },
        {
            id: 'matcha-cold-whisk',
            name: 'Matcha Cold Whisk',
            categoryId: 'matcha',
            prices: [{ size: 'S', amount: 27000 }, { size: 'L', amount: 33000 }],
            image: 'images/menu-webp/matcha-cold-whisk.webp',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'matcha-earl-grey',
            name: 'Matcha Earl Grey',
            categoryId: 'matcha',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/menu-webp/matcha-earl-grey.webp',
            status: 'available',
            sortOrder: 3,
            tags: []
        },
        {
            id: 'matcha-dau',
            name: 'Matcha Dâu',
            categoryId: 'matcha',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/menu-webp/matcha-dau.webp',
            status: 'available',
            sortOrder: 4,
            tags: []
        },
        {
            id: 'matcha-xoai',
            name: 'Matcha Xoài',
            categoryId: 'matcha',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/menu-webp/matcha-xoai.webp',
            status: 'available',
            sortOrder: 5,
            tags: []
        },
        {
            id: 'hong-tra-sot-tac',
            name: 'Hồng trà sốt tắc',
            categoryId: 'tra-trai-cay',
            prices: [{ size: 'S', amount: 15000 }, { size: 'L', amount: 20000 }],
            image: 'images/menu-webp/hong-tra-sot-tac.webp',
            status: 'available',
            sortOrder: 1,
            tags: []
        },
        {
            id: 'hong-tra-sot-chanh-day',
            name: 'Hồng trà sốt chanh dây',
            categoryId: 'tra-trai-cay',
            prices: [{ size: 'S', amount: 20000 }, { size: 'L', amount: 25000 }],
            image: 'images/menu-webp/hong-tra-sot-chanh-day.webp',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'tra-dau-tay',
            name: 'Trà dâu tây',
            categoryId: 'tra-trai-cay',
            prices: [{ size: 'S', amount: 23000 }, { size: 'L', amount: 28000 }],
            image: 'images/menu-webp/tra-dau-tay.webp',
            status: 'available',
            sortOrder: 3,
            tags: []
        },
        {
            id: 'tra-xoai-chanh-day',
            name: 'Trà xoài chanh dây',
            categoryId: 'tra-trai-cay',
            prices: [{ size: 'S', amount: 23000 }, { size: 'L', amount: 28000 }],
            image: 'images/menu-webp/tra-xoai-chanh-day.webp',
            status: 'available',
            sortOrder: 4,
            tags: []
        },
        {
            id: 'tra-atiso',
            name: 'Trà atiso',
            categoryId: 'tra-trai-cay',
            prices: [{ size: 'S', amount: 23000 }, { size: 'L', amount: 28000 }],
            image: 'images/menu-webp/tra-atiso.webp',
            status: 'available',
            sortOrder: 5,
            tags: []
        },
        {
            id: 'ca-phe-den',
            name: 'Cà phê đen',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 18000 }, { size: 'L', amount: 23000 }],
            image: 'images/menu-webp/ca-phe-den.webp',
            status: 'available',
            sortOrder: 1,
            tags: []
        },
        {
            id: 'ca-phe-sua',
            name: 'Cà phê sữa',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 20000 }, { size: 'L', amount: 25000 }],
            image: 'images/menu-webp/ca-phe-sua.webp',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'bac-xiu',
            name: 'Bạc xỉu',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 22000 }, { size: 'L', amount: 27000 }],
            image: 'images/menu-webp/bac-xiu.webp',
            status: 'available',
            sortOrder: 3,
            tags: []
        },
        {
            id: 'ca-phe-ba-tuoc',
            name: 'Cà phê Bá tước',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/menu-webp/ca-phe-ba-tuoc.webp',
            status: 'available',
            sortOrder: 4,
            tags: []
        },
        {
            id: 'cold-brew-chanh-vang',
            name: 'Cold Brew chanh vàng',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/menu-webp/cold-brew-chanh-vang.webp',
            status: 'available',
            sortOrder: 5,
            tags: []
        },
        {
            id: 'cold-brew-cam',
            name: 'Cold Brew cam',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/menu-webp/cold-brew-cam.webp',
            status: 'available',
            sortOrder: 6,
            tags: []
        },
        {
            id: 'phindi-hanh-nhan',
            name: 'Phindi hạnh nhân',
            categoryId: 'ca-phe',
            prices: [{ size: 'S', amount: 30000 }, { size: 'L', amount: 35000 }],
            image: 'images/menu-webp/phindi-hanh-nhan.webp',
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
            image: 'images/menu-webp/pho-mai-vien.webp',
            status: 'available',
            sortOrder: 1,
            tags: []
        },
        {
            id: 'tran-chau-den',
            name: 'Trân châu đen',
            categoryId: 'topping',
            price: 5000,
            image: 'images/menu-webp/tran-chau-den-trang.webp',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'tran-chau-trang',
            name: 'Trân châu trắng',
            categoryId: 'topping',
            price: 5000,
            image: 'images/menu-webp/tran-chau-den-trang.webp',
            status: 'available',
            sortOrder: 3,
            tags: []
        },
        {
            id: 'hat-no-cu-nang',
            name: 'Hạt nổ củ năng',
            categoryId: 'topping',
            price: 6000,
            image: 'images/menu-webp/hat-no-cu-nang.webp',
            status: 'available',
            sortOrder: 4,
            tags: []
        },
        {
            id: 'suong-sao',
            name: 'Sương sáo',
            categoryId: 'topping',
            price: 5000,
            image: 'images/menu-webp/suong-sao.webp',
            status: 'available',
            sortOrder: 5,
            tags: []
        },
        {
            id: 'thach-ca-phe',
            name: 'Thạch cà phê',
            categoryId: 'topping',
            price: 5000,
            image: 'images/menu-webp/thach-ca-phe.webp',
            status: 'available',
            sortOrder: 6,
            tags: []
        },
        {
            id: 'tran-chau-matcha-pho-mai',
            name: 'Trân châu matcha phô mai',
            categoryId: 'topping',
            price: 10000,
            image: 'images/menu-webp/tran-chau-matcha-pho-mai.webp',
            status: 'available',
            sortOrder: 7,
            tags: []
        }
    ]
};
