/**
 * Tệp cấu hình dữ liệu Menu & Danh mục.
 * Tách biệt hoàn toàn khỏi giao diện. Dễ dàng chuyển đổi sang gọi API (fetch) sau này.
 */

const SUUOI_DATA = {
    store: {
        name: 'SUU ƠI',
        descriptor: 'TEA & COFFEE',
        address: '263 Trần Xuân Soạn, Quận 7, TP.HCM',
        socialLinks: []
    },
    categories: [
        { id: 'ca-phe', name: 'Cà phê', sortOrder: 1, isVisible: true },
        { id: 'tra-trai-cay', name: 'Trà & Trái cây', sortOrder: 2, isVisible: true },
        { id: 'da-xay', name: 'Đá xay', sortOrder: 3, isVisible: true }
    ],
    menuItems: [
        {
            id: 'cf-sua-da',
            name: 'Cà phê sữa đá',
            categoryId: 'ca-phe',
            price: null, // Để null nghĩa là "Đang cập nhật"
            image: 'images/quan.jpg',
            description: 'Cà phê phin truyền thống kết hợp sữa đặc.',
            status: 'available', // available, sold_out, hidden
            sortOrder: 1,
            tags: ['nên thử']
        },
        {
            id: 'cf-bac-xiu',
            name: 'Bạc xỉu',
            categoryId: 'ca-phe',
            price: 35000, // Giá mẫu
            image: 'images/quan.jpg',
            description: 'Nhiều sữa, ít cà phê, êm dịu.',
            status: 'available',
            sortOrder: 2,
            tags: []
        },
        {
            id: 'cf-den-da',
            name: 'Cà phê đen đá',
            categoryId: 'ca-phe',
            price: 30000,
            image: 'images/quan.jpg',
            description: 'Đậm vị truyền thống.',
            status: 'sold_out', // Món tạm hết
            sortOrder: 3,
            tags: []
        },
        {
            id: 'tra-dao-cam-sa',
            name: 'Trà đào cam sả',
            categoryId: 'tra-trai-cay',
            price: 45000,
            image: 'images/quan.jpg',
            description: 'Trà đen, đào ngâm, cam tươi và sả thơm.',
            status: 'available',
            sortOrder: 1,
            tags: ['best seller']
        },
        {
            id: 'matcha-da-xay',
            name: 'Matcha đá xay',
            categoryId: 'da-xay',
            price: 55000,
            image: 'images/quan.jpg',
            description: 'Matcha Nhật Bản xay cùng đá và kem tươi.',
            status: 'available',
            sortOrder: 1,
            tags: []
        }
    ]
};