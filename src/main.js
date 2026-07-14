const config = {
    type: Phaser.WEBGL, // Bắt buộc dùng WEBGL để tính năng Mask hoạt động mượt mà
    width: 540,
    height: 960,
    backgroundColor: '#1e272e', // Màu nền hang động u tối
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 600 }, // Trọng lực khá mạnh để bóng rơi đầm tay
            debug: false         // Sẽ bật lên test ở Giai đoạn 2
        }
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [PlayScene]
};

const game = new Phaser.Game(config);