// shipping.test.js

const { calculateShipping } = require('./shipping');

test('basic shipping: weight=1, distance=50', () => {
    // Arrange
    const weight = 1;
    const distance = 50;
    // Act
    const result = calculateShipping(weight, distance);
    // Assert: base(50) + weight(1*10) + distance(50*5) = 310
    expect(result).toBe(310);
});

// เพิ่ม test อีกอย่างน้อย 7 cases...