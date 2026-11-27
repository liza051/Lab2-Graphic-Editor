
import { Point } from "./point.js";
import { Line } from "./line.js";
import { Rectangle } from "./rectangle.js";
import { Ellipse } from "./ellipse.js";

const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

// Максимальна кількість об'єктів
const N = 118;

// Масив посилань на геометричні об'єкти
const pcshape = [];

let shapeCount = 0;
let selectedShape = "Point";

let isDrawing = false;

let startX = 0;
let startY = 0;
let currentX = 0;
let currentY = 0;

// Назви геометричних фігур
const shapeNames = {
    Point: "Крапка",
    Line: "Лінія",
    Rectangle: "Прямокутник",
    Ellipse: "Еліпс"
};

// Класи геометричних фігур
const shapeClasses = {
    Point,
    Line,
    Rectangle,
    Ellipse
};

// Закриття всіх меню
function closeMenus() {
    document.querySelectorAll(".dropdown").forEach(menu => {
        menu.style.display = "none";
    });
}

// Відкриття та закриття меню
function toggleMenu(menuId) {
    const menu = document.getElementById(menuId);
    const isVisible = menu.style.display === "block";

    closeMenus();

    if (!isVisible) {
        menu.style.display = "block";
    }
}

// Обробники меню
document.getElementById("fileMenuButton")
    .addEventListener("click", () => toggleMenu("fileMenu"));

document.getElementById("objectsMenuButton")
    .addEventListener("click", () => toggleMenu("objectsMenu"));

document.getElementById("helpMenuButton")
    .addEventListener("click", () => toggleMenu("helpMenu"));

// Оновлення позначки поточного об'єкта
function updateSelectedShape() {
    document.querySelectorAll("[data-shape]").forEach(button => {
        const shape = button.dataset.shape;

        button.textContent =
            (shape === selectedShape ? "✓ " : "") + shapeNames[shape];
    });
}

// Вибір геометричної фігури
document.querySelectorAll("[data-shape]").forEach(button => {
    button.addEventListener("click", () => {
        selectedShape = button.dataset.shape;

        updateSelectedShape();
        closeMenus();
    });
});

// Повторне малювання всіх об'єктів
function redraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < shapeCount; i++) {
        pcshape[i].draw(ctx);
    }
}

// Отримання координат миші
function getMousePosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * canvas.width / rect.width,
        y: (event.clientY - rect.top) * canvas.height / rect.height
    };
}

// Малювання попереднього перегляду
function drawPreview() {
    redraw();

    ctx.save();

    // Синій суцільний гумовий слід
    ctx.strokeStyle = "blue";
    ctx.fillStyle = "blue";
    ctx.lineWidth = 2;
    ctx.setLineDash([]);

    const width = currentX - startX;
    const height = currentY - startY;

    if (selectedShape === "Point") {
        ctx.beginPath();
        ctx.arc(startX, startY, 3, 0, Math.PI * 2);
        ctx.fill();
    }

    if (selectedShape === "Line") {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(currentX, currentY);
        ctx.stroke();
    }

    if (selectedShape === "Rectangle") {
        ctx.strokeRect(
            Math.min(startX, currentX),
            Math.min(startY, currentY),
            Math.abs(width),
            Math.abs(height)
        );
    }

    if (selectedShape === "Ellipse") {
        ctx.beginPath();
        ctx.ellipse(
            startX,
            startY,
            Math.abs(width),
            Math.abs(height),
            0,
            0,
            Math.PI * 2
        );
        ctx.stroke();
    }

    ctx.restore();
}

// Початок малювання
canvas.addEventListener("mousedown", event => {
    if (shapeCount >= N) {
        alert("Досягнуто максимальної кількості об'єктів: 118.");
        return;
    }

    const position = getMousePosition(event);

    startX = position.x;
    startY = position.y;

    currentX = startX;
    currentY = startY;

    isDrawing = true;

    // Крапка створюється одним натисканням
    if (selectedShape === "Point") {
        finishDrawing();
    }
});

// Рух миші
canvas.addEventListener("mousemove", event => {
    if (!isDrawing) return;

    const position = getMousePosition(event);

    currentX = position.x;
    currentY = position.y;

    drawPreview();
});

// Завершення малювання
canvas.addEventListener("mouseup", () => {
    if (isDrawing) {
        finishDrawing();
    }
});

// Завершення малювання при виході курсора з полотна
canvas.addEventListener("mouseleave", () => {
    if (isDrawing) {
        finishDrawing();
    }
});

// Створення нового об'єкта
function finishDrawing() {
    isDrawing = false;

    const ShapeClass = shapeClasses[selectedShape];

    pcshape[shapeCount] = new ShapeClass(
        startX,
        startY,
        currentX,
        currentY
    );

    shapeCount++;

    redraw();
}

// Очищення полотна
document.getElementById("clearButton")
    .addEventListener("click", () => {
        pcshape.length = 0;
        shapeCount = 0;

        redraw();
        closeMenus();
    });

// Збереження зображення
document.getElementById("saveButton")
    .addEventListener("click", () => {
        const link = document.createElement("a");

        link.download = "my-drawing.png";
        link.href = canvas.toDataURL("image/png");

        link.click();

        closeMenus();
    });

// Початкове налаштування
updateSelectedShape();
redraw();
