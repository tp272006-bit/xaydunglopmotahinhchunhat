function Rectangle(x, y, length, width, color) {
    this.x = x;
    this.y = y;
    this.length = length;
    this.width = width;
    this.color = color;

    this.getArea = function() {
        return this.length * this.width;
    };

    this.getPerimeter = function() {
        return 2 * (this.length + this.width);
    };

    this.draw = function() {
        const canvas = document.getElementById("myCanvas");
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.length, this.width);
    };
}

function getRandomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}

function createRandomRectangle() {
    const canvas = document.getElementById("myCanvas");
    const maxW = canvas.width;
    const maxH = canvas.height;

    const length = Math.floor(Math.random() * 300) + 50;
    const width = Math.floor(Math.random() * 200) + 30;
    const x = Math.random() * (maxW - length);
    const y = Math.random() * (maxH - width);
    const color = getRandomColor();

    const rect = new Rectangle(x, y, length, width, color);
    rect.draw();

    document.getElementById("info").innerHTML =
        `<b>Một hình chữ nhật ngẫu nhiên được tạo!</b><br>
        Màu: ${color}<br>
        Chiều dài: ${length}<br>
        Chiều rộng: ${width}<br>
        Diện tích: ${rect.getArea()}<br>
        Chu vi: ${rect.getPerimeter()}`;
}

function createMultipleRectangles() {
    const canvas = document.getElementById("myCanvas");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 10; i++) {
        createRandomRectangle();
    }
}

createMultipleRectangles();