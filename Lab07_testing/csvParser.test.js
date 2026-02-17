// csvParser.test.js

const { parseCsvLine } = require('./csvParser');

test('simple csv: a,b,c', () => {
    const result = parseCsvLine('a,b,c');
    expect(result).toEqual(['a', 'b', 'c']);
});

// เพิ่ม test อีกอย่างน้อย 6 cases...