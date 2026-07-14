class PlayScene extends Phaser.Scene {
    constructor() {
        super('PlayScene');
    }

    preload() {
        // =======================================================
        // TỰ ĐỘNG VẼ ẢNH TẠM (MOCKUP ASSETS) ĐỂ TEST CHỨC NĂNG
        // =======================================================
        
        // 1. Tạo "Cọ vẽ" (Brush) hình tròn mềm để khoét cát (Bán kính 40px)
        let brushGraphics = this.make.graphics();
        brushGraphics.fillStyle(0xffffff, 1);
        brushGraphics.fillCircle(40, 40, 40);
        brushGraphics.generateTexture('brush', 80, 80);

        // 2. Tạo Ảnh "Nền Cát" (Màu vàng cam) kích thước bằng cả màn hình
        let sandGraphics = this.make.graphics();
        sandGraphics.fillStyle(0xf39c12, 1); 
        sandGraphics.fillRect(0, 0, 540, 960);
        sandGraphics.generateTexture('sand_bg', 540, 960);

        // 3. Tạo Ảnh "Nền Hang Động" phía sau (Màu nâu đen)
        let caveGraphics = this.make.graphics();
        caveGraphics.fillStyle(0x2c3e50, 1);
        caveGraphics.fillRect(0, 0, 540, 960);
        caveGraphics.generateTexture('cave_bg', 540, 960);
    }

   create() {
        // =======================================================
        // LẤY KÍCH THƯỚC GỐC CỦA GAME THAY VÌ KÍCH THƯỚC SCALE
        // =======================================================
        let gameWidth = this.sys.game.config.width;   // Lấy cứng 540
        let gameHeight = this.sys.game.config.height; // Lấy cứng 960

        // 1. Dựng nền hang động (Nằm dưới cùng)
        this.add.image(0, 0, 'cave_bg').setOrigin(0);

        // 2. Khởi tạo Kính lọc đục lỗ (RenderTexture) ÉP CỨNG ĐÚNG KÍCH THƯỚC GỐC
        this.rt = this.make.renderTexture({ width: gameWidth, height: gameHeight });

        // 3. Dựng Cát (Nằm trên hang động)
        this.sandLayer = this.add.image(0, 0, 'sand_bg').setOrigin(0);

        // =======================================================
        // MAGIC LÀ Ở ĐÂY: ÁP DỤNG MẶT NẠ ĐẢO NGƯỢC
        // =======================================================
        let mask = this.rt.createBitmapMask();
        mask.invertAlpha = true; // Chỗ nào có vẽ cọ (Alpha=1) thì Cát sẽ biến mất (Alpha=0)
        this.sandLayer.setMask(mask);

        // 4. Bắt sự kiện Vuốt để Đục lỗ Cát
        this.input.on('pointermove', this.handlePointerMove, this);
        
        // Sửa lỗi: Nếu người chơi chỉ CHẤM 1 cái (không vuốt) cũng phải đục được cát
        this.input.on('pointerdown', this.handlePointerMove, this);

        // UI chữ hướng dẫn
        this.add.text(gameWidth / 2, 50, "Vuốt màn hình để đào cát!", { font: 'bold 24px Arial', fill: '#ffffff' }).setOrigin(0.5);
    }

    handlePointerMove(pointer) {
        // Chỉ đục cát khi người chơi đang đè ngón tay/đè chuột xuống
        if (pointer.isDown) {
            // Lệnh draw sẽ dập cái ảnh 'brush' lên RenderTexture tại tọa độ chuột.
            // Trừ đi 40 (bán kính cọ) để cọ nằm chính giữa tâm ngón tay.
            this.rt.draw('brush', pointer.x - 40, pointer.y - 40);
        }
    }
}