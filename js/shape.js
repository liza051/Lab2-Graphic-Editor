
export class Shape {
    constructor(x1, y1, x2, y2) {
        if (new.target === Shape) {
            throw new Error("Shape — абстрактний клас");
        }

        this.x1 = x1;
        this.y1 = y1;
        this.x2 = x2;
        this.y2 = y2;
    }

    // Абстрактний метод для малювання фігур
    draw(ctx) {
        throw new Error("Метод draw() потрібно реалізувати");
    }

    // Метод для малювання гумового сліду
    drawPreview(ctx, x, y) {
        ctx.save();

        ctx.strokeStyle = "blue";
        ctx.lineWidth = 2;
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.moveTo(this.x1, this.y1);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.restore();
    }
}

